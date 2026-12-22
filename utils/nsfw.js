// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const axios=require('axios');
const apis=require('./apis');
const {normalizarVideoWhatsappInfo,comprimirGifMp4}=require('./video');
const crypto=require('crypto');
const {idDoRemetente,normalizarJid,digitosDe}=require('./identidade');
const db=require('./db');
const rede=require('./rede');
// APIs +18 GRATIS, sem chave (testadas):
// - RedGifs: token temporario gratis em /v2/auth/temporary (sem chave), depois busca em /v2/gifs/search
// - Eporner: API publica /api/v2/video/search (thumb + link; o MP4
//   direto do CDN deles bloqueia, entao nao tentamos baixar o arquivo)
// - waifu.pics NSFW: https://api.waifu.pics/nsfw/{waifu,neko,trap,blowjob}
//   (reserva TARDIA desde a v2.19.7: diagnostico real 2026-12-22
//   mostrou DNS dela bloqueado pela operadora do Vinicius)
// - nekos.life: GET /api/v2/img/lewd devolve {url} (foto de reserva;
//   conferido 2026-12-21: so lewd/neko/waifu/spank vivos, resto 500)
// - Danbooru: /posts.json?tags=rating:e+<acao> (foto/animado da
//   acao; API e CDN exigem UA do bot, UA de navegador = 403)
// - Konachan: /post.json?tags=rating:e+<acao> (reserva nova
//   v2.19.7, conferida ao vivo 2026-12-22; arquivo grande, so
//   entra candidato leve <=8MB)
// - Eporner vira video de verdade via yt-dlp na pagina do video;
//   se nao baixar, thumb (default_thumb.src) + link
// - RedTube: API publica sem chave (api.redtube.com,
//   redtube.Videos.searchVideos) — busca por atriz com capa e
//   link, conferida ao vivo 2026-12-21 (Sweetie Fox e Mia).
//   Reserva forte ao lado do Eporner, buscada em paralelo.
// REGRA DE OURO: comando +18 NUNCA volta de maos vazias. A cadeia e
// RedGifs video -> Eporner thumb+link -> waifu.pics foto ->
// nekos.life foto -> texto com link de busca. A midia e entregue
// onde o comando foi usado (grupo ou PV); o dono pode mandar pro
// PV com $midia18 pv.
const espera=ms=>new Promise(r=>setTimeout(r,ms));
// Teto de tempo: nenhuma etapa (nem a cadeia inteira) pode ficar
// pendurada minutos no celular. Estourou, cai pra reserva seguinte.
// Disjuntor de fonte: API que caiu 3x seguidas fica 2 min fora da
// cadeia, pra comando nao esperar fonte morta toda vez (o relato
// "a API caiu, nenhum carrega" era espera em cascata). Sucesso zera.
// v2.19.6: disjuntor meio-aberto (utils/rede.js) — fonte que
// caiu testa de novo sozinha apos 60s e nunca ficam TODAS as
// fontes +18 travadas juntas (relato "todas as APIs caiu").
const GRUPO18=['waifu','nekos','danbooru','konachan','nekosapi','redgifs','eporner','redtube'];
function fonteFora(nome){ return !rede.podeUsar(nome,GRUPO18); }
function fonteFalhou(nome,erro){
  rede.falhou(nome,erro);
  // DNS bloqueado (waifu.pics na operadora dele) nao volta em
  // segundos: abre o disjuntor ja e a fonte sai da fila.
  if(rede.classificarErro(erro).tipo==='dns'){ rede.falhou(nome,erro); rede.falhou(nome,erro); }
}
function fonteOk(nome){ rede.ok(nome); }
function causa18(){ return rede.causaProvavel(rede.errosRecentes(GRUPO18)); }
function comTimeout(promessa,ms,rotulo){
  let t; const limite=new Promise((_,rej)=>{ t=setTimeout(()=>rej(new Error((rotulo||'etapa')+' demorou demais ('+Math.round(ms/1000)+'s)')),ms); });
  return Promise.race([Promise.resolve(promessa),limite]).finally(()=>clearTimeout(t));
}

// Histórico dos últimos enviados (runtime, fora do zip): o mesmo
// vídeo/figurinha não repete toda vez. Guarda só IDs/URLs/hashes.
function historico18(){
  const d=db.read('historico-midia18.json',{});
  return (d&&typeof d==='object'&&!Array.isArray(d))?d:{};
}
function registrarHistorico18(chave,id){
  if(!chave||!id) return;
  try{
    const h=historico18();
    const lista=Array.isArray(h[chave])?h[chave]:[];
    h[chave]=[String(id),...lista.filter(x=>x!==String(id))].slice(0,120);
    db.write('historico-midia18.json',h);
  }catch(e){}
}
function jaEnviado18(chave,id){
  if(!id) return false;
  const lista=historico18()[chave];
  return Array.isArray(lista)&&lista.includes(String(id));
}
function embaralhar(lista){
  const a=[...(lista||[])];
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}
function hashCurto(texto){ return crypto.createHash('sha256').update(String(texto)).digest('hex').slice(0,24); }
function restante(deadline){ return Math.max(0,deadline-Date.now()); }
function orcamento(deadline,cap){ return Math.min(cap,restante(deadline)); }
async function waifuNsfw(cat){
  if(fonteFora('waifu')) throw new Error('waifu fora do ar (disjuntor)');
  const cats=['waifu','neko','trap','blowjob'];
  const c=cats.includes(cat)?cat:cats[Math.floor(Math.random()*cats.length)];
  try{
    const r=await axios.get(apis.get('waifu')+'/nsfw/'+c,{timeout:4000}); // reserva tardia: timeout curto
    if(!r.data||!r.data.url) throw new Error('waifu sem url');
    fonteOk('waifu');
    return r.data.url;
  }catch(e){ fonteFalhou('waifu',e); throw e; }
}
// Conferido ao vivo 2026-12-21: nekos.life so mantem lewd/neko/
// waifu/spank; blowjob/anal/cum/boobs/hentai etc. devolvem 500.
// Categoria morta cai pra lewd em vez de falhar a reserva.
const CATS_NEKOS_VIVAS=['lewd','neko','waifu','spank'];
async function nekosCategoria(cat){
  if(fonteFora('nekos')) throw new Error('nekos fora do ar (disjuntor)');
  const c=CATS_NEKOS_VIVAS.includes(cat)?cat:'lewd';
  try{
    const r=await axios.get(apis.get('nekos')+'/api/v2/img/'+c,{timeout:7000});
    if(!r.data||!r.data.url) throw new Error('nekos sem url');
    fonteOk('nekos');
    return r.data.url;
  }catch(e){ fonteFalhou('nekos',e); throw e; }
}
// Danbooru: foto hentai POR ACAO (tag), sem chave. So arquivo
// leve jpg/png/webp; gif/mp4 e arquivo gigante ficam fora.
async function danbooruFotos(tags,limite){
  if(fonteFora('danbooru')) throw new Error('danbooru fora do ar (disjuntor)');
  const tag=(Array.isArray(tags)?tags:[tags]).filter(Boolean)[0]||'1girl';
  try{
    const pagina=1+Math.floor(Math.random()*5);
    const r=await axios.get(apis.get('danbooru')+'/posts.json',{params:{limit:30,page:pagina,tags:'rating:e '+tag},timeout:9000,headers:{'User-Agent':rede.UA_APP,Accept:'application/json'}});
    fonteOk('danbooru');
    return (Array.isArray(r.data)?r.data:[])
      .filter(x=>x&&x.file_url&&['jpg','png','webp'].includes(x.file_ext)&&(x.file_size||0)<=8*1024*1024)
      .slice(0,limite||8)
      .map(x=>({url:x.file_url,fonte:'danbooru/'+tag,id:'danbooru:'+x.id}));
  }catch(e){ fonteFalhou('danbooru',e); throw e; }
}
// Danbooru ANIMADO por acao (v2.19.5, conferido ao vivo
// 2026-12-21: gif/mp4 rating:e por tag, arquivo leve existe).
// Reserva de GIF quando o RedGifs nao entrega: baixa, comprime
// pra GIF leve em loop igual ao caminho principal.
async function danbooruAnimados(tag,limite){
  if(fonteFora('danbooru')) throw new Error('danbooru fora do ar (disjuntor)');
  const t=tag||'sex';
  try{
    const pagina=1+Math.floor(Math.random()*3);
    const r=await axios.get(apis.get('danbooru')+'/posts.json',{params:{limit:40,page:pagina,tags:'rating:e '+t+' (filetype:mp4 or filetype:gif or filetype:webm)'},timeout:12000,headers:{'User-Agent':rede.UA_APP,Accept:'application/json'}});
    fonteOk('danbooru');
    return (Array.isArray(r.data)?r.data:[])
      .filter(x=>x&&x.file_url&&['mp4','gif','webm'].includes(x.file_ext)&&(x.file_size||0)>0&&(x.file_size||0)<=8*1024*1024)
      .sort((a,b)=>(a.file_size||0)-(b.file_size||0))
      .slice(0,limite||6)
      .map(x=>({url:x.file_url,fonte:'danbooru-animado/'+t,id:'danbooru:'+x.id,tamanho:x.file_size}));
  }catch(e){ fonteFalhou('danbooru',e); throw e; }
}
// Konachan (v2.19.7, publica sem chave, conferida ao vivo
// 2026-12-22): foto/animado hentai por tag, reserva do Danbooru.
// Arquivo de la e grande (wallpaper): so candidato leve entra.
async function konachanPosts(tag,animado,limite){
  if(fonteFora('konachan')) throw new Error('konachan fora do ar (disjuntor)');
  const t=tag||'sex';
  try{
    const pagina=1+Math.floor(Math.random()*3);
    const r=await axios.get(apis.get('konachan')+'/post.json',{params:{limit:40,page:pagina,tags:'rating:e '+t+(animado?' animated':'')},timeout:10000,headers:{'User-Agent':rede.UA_NAVEGADOR}});
    fonteOk('konachan');
    const exts=animado?['mp4','gif','webm']:['jpg','png','webp'];
    return (Array.isArray(r.data)?r.data:[])
      .filter(x=>x&&x.file_url&&exts.includes(x.file_ext)&&(x.file_size||0)>0&&(x.file_size||0)<=8*1024*1024)
      .sort((a,b)=>(a.file_size||0)-(b.file_size||0))
      .slice(0,limite||6)
      .map(x=>({url:x.file_url,fonte:'konachan'+(animado?'-animado':'')+'/'+t,id:'konachan:'+x.id,tamanho:x.file_size}));
  }catch(e){ fonteFalhou('konachan',e); throw e; }
}
async function konachanFotos(tag,limite){ return konachanPosts(tag,false,limite||8); }
async function konachanAnimados(tag,limite){ return konachanPosts(tag,true,limite||6); }
// NekosAPI (v2.19.5, publica sem chave, conferida ao vivo
// 2026-12-21): foto explicit de reserva quando waifu/nekos caem.
async function nekosApiFoto(){
  if(fonteFora('nekosapi')) throw new Error('nekosapi fora do ar (disjuntor)');
  try{
    const r=await axios.get(apis.get('nekosapi')+'/v4/images/random',{params:{rating:'explicit',limit:5},timeout:10000});
    fonteOk('nekosapi');
    const lista=(Array.isArray(r.data)?r.data:[]).map(x=>x&&x.url).filter(Boolean);
    if(!lista.length) throw new Error('nekosapi sem url');
    return lista[Math.floor(Math.random()*lista.length)];
  }catch(e){ fonteFalhou('nekosapi',e); throw e; }
}
// Download bruto de animacao (gif/mp4/webm) com assinatura
// conferida: quem prova duracao/tamanho e o comprimirGifMp4.
async function baixarBruto18(url,timeoutMs){
  try{
    const r=await axios.get(url,{responseType:'arraybuffer',timeout:timeoutMs||25000,maxContentLength:10*1024*1024,maxBodyLength:10*1024*1024,headers:rede.headersParaUrl(url)});
    const buf=Buffer.from(r.data);
    if(buf.length<5000) return null;
    const gif=buf.toString('ascii',0,4)==='GIF8';
    const mp4=buf.toString('ascii',4,8)==='ftyp';
    const webm=buf[0]===0x1a&&buf[1]===0x45&&buf[2]===0xdf&&buf[3]===0xa3;
    return (gif||mp4||webm)?buf:null;
  }catch(e){ return null; }
}
async function nekosLewd(){ return nekosCategoria('lewd'); }
// Banco de fotos +18: muitas categorias em 2 APIs + posters do
// RedGifs por termo. Nada de uma fonte só repetindo.
const CATS_WAIFU_18=['blowjob','waifu','neko','trap'];
const CATS_NEKOS_18=['lewd','neko','waifu','spank']; // so as vivas (2026-12-21)
const TAGS_DANBOORU_18=['fellatio','anal','cowgirl_position','spanking','bondage','blindfold','cum','breasts','pussy','sex','yuri','masturbation','orgasm','riding','doggy_style','missionary','cunnilingus','paizuri','footjob','handjob'];
const TERMOS_FOTO_18=['blowjob','boobs','pussy','ass','nude','amateur','milf','latina','ebony','asian','blonde','brunette','lesbian','threesome','creampie','cumshot','deepthroat','riding','doggy style','missionary','anal','oral','masturbation','orgasm','squirting','big tits','big ass','onlyfans','brazilian','redhead','tattoo','lingerie','shower','pool','beach nude','homemade','couple','wife','girlfriend','stepsister','teacher','nurse','maid','cosplay nude','hentai','anime nude'];
function planosFoto18(catWaifu,estilo){
  // Ordem v2.19.7 (diagnostico real 2026-12-22): fontes que
  // resolvem no celular primeiro (nekos/danbooru/konachan),
  // poster do RedGifs depois, waifu.pics POR ULTIMO (DNS
  // bloqueado na operadora dele; so ajuda onde resolve).
  const fortes=[],poster=[],tardios=[];
  for(const c of CATS_NEKOS_18) fortes.push({fonte:'nekos/'+c,buscar:()=>nekosCategoria(c)});
  for(const t of TAGS_DANBOORU_18) fortes.push({fonte:'danbooru/'+t,danbooru:t});
  for(const t of TAGS_DANBOORU_18) fortes.push({fonte:'konachan/'+t,konachan:t});
  fortes.push({fonte:'nekosapi',buscar:()=>nekosApiFoto()});
  // Poster do RedGifs so se ele nao estiver no disjuntor: com a
  // API caida, plano de poster so fazia a cadeia esperar a toa.
  if(!fonteFora('redgifs')) for(const t of TERMOS_FOTO_18) poster.push({fonte:'redgifs/'+t,termo:t});
  for(const c of CATS_WAIFU_18) tardios.push({fonte:'waifu/'+c,buscar:()=>waifuNsfw(c)});
  if(catWaifu){
    const i=tardios.findIndex(x=>x.fonte==='waifu/'+catWaifu);
    if(i>0){ const [x]=tardios.splice(i,1); tardios.unshift(x); }
  }
  // Intercala por fonte (nekos/danbooru/konachan/nekosapi):
  // embaralhar tudo junto podia gastar as tentativas so em
  // danbooru/konachan vazios e nunca chegar no nekos.
  const porFonte={};
  for(const p of embaralhar(fortes)){
    const chave=p.fonte.split('/')[0];
    (porFonte[chave]=porFonte[chave]||[]).push(p);
  }
  const intercalados=[];
  let restam=true;
  while(restam){
    restam=false;
    for(const chave of Object.keys(porFonte)){
      if(porFonte[chave].length){ intercalados.push(porFonte[chave].shift()); restam=true; }
    }
  }
  return [...intercalados,...embaralhar(poster),...tardios];
}
// Junta candidatas de várias fontes (sem repetir URL nem as do
// histórico), pra quem chama tentar uma a uma até uma prestar.
async function fotos18Candidatas(catWaifu,limite,chaveHistorico,estilo){
  const chave=chaveHistorico||'foto18';
  const achadas=[]; const vistas=new Set();
  const planos=planosFoto18(catWaifu,estilo);
  let tentativas=0;
  for(const plano of planos){
    if(achadas.length>=(limite||8)||tentativas>=10) break;
    tentativas++;
    try{
      if(plano.danbooru||plano.konachan){
        const lista=plano.danbooru?await danbooruFotos(plano.danbooru,10):await konachanFotos(plano.konachan,10);
        for(const foto of embaralhar(lista)){
          if(vistas.has(foto.url)||jaEnviado18(chave,foto.url)) continue;
          vistas.add(foto.url); achadas.push(foto);
          if(achadas.length>=(limite||8)) break;
        }
      }else if(plano.termo){
        const lista=await redgifsSearch(plano.termo,40);
        for(const g of embaralhar(lista)){
          const url=g.preview||g.poster;
          if(!url||vistas.has(url)||jaEnviado18(chave,url)) continue;
          vistas.add(url);
          achadas.push({url,fonte:plano.fonte,id:g.id||url});
          if(achadas.length>=(limite||8)) break;
        }
      }else{
        const url=await plano.buscar();
        if(url&&!vistas.has(url)&&!jaEnviado18(chave,url)){
          vistas.add(url);
          achadas.push({url,fonte:plano.fonte,id:url});
        }
      }
    }catch(e){ /* fonte caiu: próxima do banco */ }
  }
  return embaralhar(achadas);
}
// Foto +18 de reserva variada: sorteia fonte/categoria e evita
// repetir as últimas. Devolve {url, fonte} ou null.
async function foto18Reserva(catWaifu,chaveHistorico){
  const chave=chaveHistorico||'foto18';
  const candidatas=await fotos18Candidatas(catWaifu,6,chave);
  const foto=candidatas[0]||null;
  if(foto) registrarHistorico18(chave,foto.url);
  return foto;
}

// Baixa a foto e confere assinatura/tamanho antes de entregar:
// URL que devolve HTML/erro nunca vira imagem quebrada no chat.
async function baixarFoto18(url,timeoutMs){
  try{
    const r=await axios.get(url,{responseType:'arraybuffer',timeout:timeoutMs||15000,maxContentLength:12*1024*1024,maxBodyLength:12*1024*1024,headers:rede.headersParaUrl(url)});
    const buf=Buffer.from(r.data);
    if(buf.length<2500) return null; // capa pequena valida (assinatura confere abaixo)
    const esperado=Number(r.headers&&r.headers['content-length'])||0;
    if(esperado&&buf.length<esperado) return null;
    const jpg=buf[0]===0xff&&buf[1]===0xd8;
    const png=buf.subarray(0,8).equals(Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a]));
    const gif=buf.toString('ascii',0,4)==='GIF8';
    const webp=buf.toString('ascii',0,4)==='RIFF'&&buf.toString('ascii',8,12)==='WEBP';
    return (jpg||png||gif||webp)?buf:null;
  }catch(e){ return null; }
}
let rgToken=null, rgTokenAt=0;
async function rgNovoToken(){
  const t=await axios.get(apis.get('redgifs')+'/v2/auth/temporary',{timeout:10000});
  if(!t.data||!t.data.token) throw new Error('redgifs sem token');
  rgToken=t.data.token; rgTokenAt=Date.now();
}
async function redgifsSearch(query,count){
  // O token do RedGifs fica preso ao IP que pediu; na rede movel o
  // IP troca e a busca pode dar 401. 2 tentativas com token novo.
  // Pagina quase sempre 1: pagina sorteada (1-8) voltava vazia em
  // termo de nicho e o comando parecia "API caiu".
  // Disjuntor: caiu 2x, fica 3 min fora e a reserva assume na hora.
  if(fonteFora('redgifs')) throw new Error('redgifs fora do ar (disjuntor)');
  let ultimoErro=null;
  for(let tentativa=1; tentativa<=2; tentativa++){
    try{
      if(!rgToken || Date.now()-rgTokenAt>20*60*1000) await rgNovoToken();
      const ordens=['trending','latest','top'];
      const ordem=ordens[Math.floor(Math.random()*ordens.length)];
      const pagina=Math.random()<0.8?1:2;
      const r=await axios.get(apis.get('redgifs')+'/v2/gifs/search',{params:{query:query,order:ordem,count:Math.min(count||40,80),page:pagina},headers:{Authorization:'Bearer '+rgToken},timeout:10000});
      fonteOk('redgifs');
      return (r.data.gifs||[]).map(g=>({id:g.id,titulo:g.title||query,tags:(g.tags||[]).map(t=>String(t).toLowerCase()), duracao:Number(g.duration)||0, largura:g.width||0, altura:g.height||0, gif:(g.urls&&g.urls.hd)||(g.urls&&g.urls.sd)||g.url, hd:(g.urls&&g.urls.hd)||null, sd:(g.urls&&g.urls.sd)||null, pagina:'https://www.redgifs.com/watch/'+g.id, preview:(g.urls&&g.urls.poster)||null, poster:(g.urls&&g.urls.poster)||null}));
    }catch(e){
      ultimoErro=e;
      const status=e.response&&e.response.status;
      if(status===401){ rgToken=null; }
      else if(status && status<500 && status!==429) break;
      if(tentativa<2) await espera(600);
    }
  }
  fonteFalhou('redgifs',ultimoErro);
  throw ultimoErro||new Error('redgifs falhou');
}
// Baixa um video e confere se e um MP4 valido (atom 'ftyp').
// O bot antes mandava so a URL e o WhatsApp as vezes recebia o arquivo
// estragado ("algo errado com o arquivo de video"). Baixando antes, a
// gente so manda o video se ele estiver inteiro.
async function baixarVideo(url){
  try{
    const r=await axios.get(url,{responseType:'arraybuffer',timeout:25000,maxContentLength:32*1024*1024,maxBodyLength:32*1024*1024,headers:rede.headersParaUrl(url)});
    const buf=Buffer.from(r.data);
    if(buf.length<2000) return null; // quem prova e o ffprobe na normalizacao
    const esperado=Number(r.headers&&r.headers['content-length'])||0;
    if(esperado&&buf.length<esperado) return null; // download truncado
    if(buf.toString('ascii',4,8)!=='ftyp') return null;
    return buf;
  }catch(e){ return null; }
}
// Ordena candidatos: fora do histórico primeiro, preferência por
// vídeo mais longo (sem prender sempre no mesmo) + sorteio.
function ordenarCandidatosVideo(lista,chave){
  const vistos=new Set(); const unicos=[];
  for(const g of lista||[]){
    const id=g.id||g.pagina||g.gif;
    const tituloNorm=String(g.titulo||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
    if(!id||vistos.has(id)||(tituloNorm&&vistos.has('t:'+tituloNorm))) continue;
    vistos.add(id); if(tituloNorm) vistos.add('t:'+tituloNorm); unicos.push(g);
  }
  return unicos.map(g=>{
    const dur=Number(g.duracao)||0;
    const notaDuracao=(dur>0&&dur<8?-1.5:0)+Math.min(dur,240)/240; // curtinho perde, longo ganha
    const repetido=jaEnviado18(chave,g.id||g.pagina)?-10:0;
    return {g,nota:repetido+notaDuracao*2.4+Math.random()*1.8};
  }).sort((a,b)=>b.nota-a.nota).map(x=>x.g);
}
// Busca MUITOS resultados (várias ordens/páginas/termos), mistura,
// prefere os mais longos, evita repetir os últimos e só devolve
// vídeo NORMALIZADO e provado pelo ffprobe. Candidato quebrado é
// descartado e o próximo entra — nunca manda arquivo recusado.
async function redgifsVideoValido(query,count,opts){
  const chave=(opts&&opts.chaveHistorico)||('video:'+String(query).toLowerCase());
  const termos=embaralhar([...new Set([query,...((opts&&opts.termos)||[])].filter(Boolean))]);
  const pool=[];
  const buscas=Math.min(4,termos.length);
  for(let i=0;i<buscas;i++){
    try{ pool.push(...await redgifsSearch(termos[i],count||40)); }catch(e){}
    if(pool.length>=90) break;
  }
  if(!pool.length) return null;
  const candidatos=ordenarCandidatosVideo(pool,chave);
  const inicio=Date.now();
  const limiteTempo=(opts&&opts.limiteTempoMs)||110000;
  let tentativas=0;
  for(const g of candidatos){
    if(tentativas>=10||Date.now()-inicio>limiteTempo) break;
    const urls=[g.sd,g.hd,g.gif].filter((u,i,a)=>u&&a.indexOf(u)===i);
    for(const url of urls){
      if(tentativas>=10||Date.now()-inicio>limiteTempo) break;
      tentativas++;
      const bruto=await baixarVideo(url);
      if(!bruto){ console.log('⚠️ +18: candidato não baixou inteiro, tentando o próximo.'); continue; }
      const pronto=await normalizarVideoWhatsappInfo(bruto,60000).catch(()=>null);
      if(!pronto){ console.log('⚠️ +18: candidato não validou no ffprobe/conversão, tentando o próximo.'); continue; }
      return {buf:pronto.buf, titulo:g.titulo, pagina:g.pagina, id:g.id||g.pagina,
        duracao:pronto.segundos||g.duracao||0, chaveHistorico:chave};
    }
  }
  return null;
}
// Busca no Eporner (API publica, sem chave) e devolve o primeiro
// resultado com thumb e link: {titulo, url, thumb, duracao} ou null.
// Nao baixa o MP4 (o CDN deles bloqueia); a entrega e a thumbnail
// como imagem + link para assistir.
function normalizarTexto18(t){
  return String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
}
// Pontuacao do nome no resultado: frase inteira vale mais,
// cada palavra no titulo vale mais que em keywords/tags, palavra
// distintiva longa (sweetie, khalifa) sozinha ja conta. O filtro
// antigo exigia TODAS as palavras e rejeitava resultado bom
// (titulo so com "Sweetie" ou tag "sweetie fox" sem titulo);
// agora candidata fraca fica no fim da fila, nunca na frente.
function pontuarNome18(titulo,extras,nome){
  const palavras=normalizarTexto18(nome).split(' ').filter(x=>x.length>2);
  if(!palavras.length) return {nota:10,forte:true};
  const tit=normalizarTexto18(titulo);
  const ext=normalizarTexto18(extras);
  const frase=palavras.join(' ');
  let nota=0;
  if(tit.includes(frase)) nota+=12;
  if(ext.includes(frase)) nota+=8;
  let achadas=0;
  for(const palavra of palavras){
    let pontos=0;
    if(tit.includes(palavra)) pontos+=4;
    if(ext.includes(palavra)) pontos+=2;
    if(!pontos&&(tit+ext).replace(/ /g,'').includes(palavra)) pontos+=3;
    if(pontos) achadas++;
    nota+=pontos;
  }
  const distintiva=palavras.some(x=>x.length>=6&&(tit.includes(x)||ext.includes(x)));
  const forte=nota>=8||achadas>=palavras.length||distintiva;
  return {nota,forte};
}
function epornerCombina(v,nome){
  return pontuarNome18(v.title||'',v.keywords||'',nome).nota>0;
}
function duracaoTexto18(seg){
  if(!seg) return '';
  const h=Math.floor(seg/3600), m=Math.floor((seg%3600)/60), r=seg%60;
  return h?h+':'+String(m).padStart(2,'0')+':'+String(r).padStart(2,'0')
          :m+':'+String(r).padStart(2,'0');
}
function notaDuracao18(seg){
  return seg>=60&&seg<=900?2.2:seg>0&&seg<60?0.4:seg>1800?-1:0.8;
}
// Candidatas do Eporner (API publica, sem chave), pontuadas pelo
// nome e ordenadas. BUG CORRIGIDO v2.19.4: default_thumb e OBJETO
// {src,width,height}, nao link. v2.19.5: guarda TODAS as thumbs
// pra tentar uma a uma, e a 2a busca so roda se a 1a rendeu pouco
// (antes gastava tempo e podia marcar a fonte boa como caida).
async function epornerCandidatos(termo,nome,chaveHistorico){
  const chave=chaveHistorico||('eporner:'+String(nome||termo).toLowerCase());
  if(fonteFora('eporner')){ console.log('⚠️ +18: Eporner no disjuntor, pulando.'); return []; }
  const vistos=new Set(); const todos=[];
  const buscas=[{query:termo,order:'most-popular',page:1},{query:nome||termo,order:'top-rated',page:1}];
  for(const busca of buscas){
    if(todos.length>=6) break;
    try{
      const r=await axios.get(apis.get('eporner')+'/api/v2/video/search/',{params:{query:busca.query,per_page:30,page:busca.page,order:busca.order,format:'json'},timeout:12000,headers:{'User-Agent':rede.UA_NAVEGADOR}});
      fonteOk('eporner'); // respondeu: nao e fonte caida, mesmo se filtrar tudo
      for(const v of ((r.data&&r.data.videos)||[])){
        if(!v||!v.url||vistos.has(v.url)) continue;
        const ponto=pontuarNome18(v.title||'',v.keywords||'',nome||termo);
        if(!ponto.nota) continue;
        vistos.add(v.url); todos.push({v,ponto});
      }
    }catch(e){ fonteFalhou('eporner',e); console.log('⚠️ +18: busca Eporner falhou ('+(e&&e.message||e)+').'); break; } // mesmo host: repetir so gasta tempo e disjuntor
  }
  return todos.map(({v,ponto})=>{
    let seg=Number(v.length_sec)||0;
    if(!seg&&typeof v.length_min==='string'&&v.length_min.includes(':')){
      seg=v.length_min.split(':').map(Number).reduce((a,n)=>a*60+(n||0),0);
    }else if(!seg&&v.length_min) seg=Number(v.length_min)*60||0;
    const thumbs=[v.default_thumb,...(Array.isArray(v.thumbs)?v.thumbs:[])]
      .map(t=>typeof t==='string'?t:t&&t.src).filter(Boolean)
      .filter((u,i,a)=>a.indexOf(u)===i);
    const repetido=jaEnviado18(chave,v.url)?-10:0;
    return {titulo:v.title||termo,url:v.url,thumb:thumbs[0]||null,thumbs,
      duracao:duracaoTexto18(seg),segundos:seg,id:v.url,chaveHistorico:chave,
      fonte:'eporner',notaNome:ponto.nota,forte:ponto.forte,
      nota:repetido+notaDuracao18(seg)+Math.random()*1.4};
  }).sort((a,b)=>(b.forte-a.forte)||(b.notaNome-a.notaNome)||(b.nota-a.nota));
}
async function epornerBuscar(termo,chaveHistorico,nome){
  const lista=await epornerCandidatos(termo,nome,chaveHistorico);
  return lista[0]||null;
}
// API NOVA v2.19.5 — RedTube (publica, sem chave, conferida ao
// vivo 2026-12-21: "sweetie fox" e "mia khalifa" com 20
// resultados, capa baixavel e link do video). Reserva forte ao
// lado do Eporner: se uma fonte nao entrega no celular, a outra
// entrega capa+link (e o video via yt-dlp quando der).
async function redtubeCandidatos(termo,nome,chaveHistorico){
  const chave=chaveHistorico||('redtube:'+String(nome||termo).toLowerCase());
  if(fonteFora('redtube')){ console.log('⚠️ +18: RedTube no disjuntor, pulando.'); return []; }
  try{
    const r=await axios.get(apis.get('redtube')+'/',{params:{data:'redtube.Videos.searchVideos',output:'json',search:nome||termo,page:1},timeout:12000,headers:{'User-Agent':rede.UA_NAVEGADOR}});
    fonteOk('redtube');
    const lista=((r.data&&r.data.videos)||[]).map(x=>x&&x.video).filter(Boolean);
    return lista.map(v=>{
      const tags=(Array.isArray(v.tags)?v.tags:[]).map(t=>t&&t.tag_name).filter(Boolean).join(' ');
      const ponto=pontuarNome18(v.title||'',tags,nome||termo);
      const seg=String(v.duration||'').split(':').map(Number).reduce((a,n)=>a*60+(n||0),0);
      const thumbs=[v.default_thumb,v.thumb,...(Array.isArray(v.thumbs)?v.thumbs.map(t=>t&&t.src):[])]
        .filter(Boolean).filter((u,i,a)=>a.indexOf(u)===i);
      const repetido=jaEnviado18(chave,v.url)?-10:0;
      return {titulo:v.title||termo,url:v.url,thumb:thumbs[0]||null,thumbs,
        duracao:duracaoTexto18(seg),segundos:seg,id:v.url,chaveHistorico:chave,
        fonte:'redtube',notaNome:ponto.nota,forte:ponto.forte,
        nota:repetido+notaDuracao18(seg)+Math.random()*1.4};
    }).filter(x=>x.url&&x.notaNome>0)
      .sort((a,b)=>(b.forte-a.forte)||(b.notaNome-a.notaNome)||(b.nota-a.nota));
  }catch(e){
    fonteFalhou('redtube',e);
    console.log('⚠️ +18: busca RedTube falhou ('+(e&&e.message||e)+').');
    return [];
  }
}
// Destino da midia +18: no chat onde pediram (padrao) ou no PV.
//
// BUG QUE ISSO CORRIGE: o destino antigo pegava os digitos do
// participant e montava "<digitos>@s.whatsapp.net". Com a migracao
// pra LID, o participant pode vir como @lid (ID longo, nao e
// telefone): o bot mandava a midia pra um "numero" inexistente e
// ela sumia sem erro nenhum no grupo ("ja to fazendo seu video..."
// e nada chegava no PV).
// Agora: resolve o telefone de verdade (participantAlt via
// identidade; se so houver LID, procura o participante no
// groupMetadata e usa o phoneNumber dele). So usa @lid se nao
// houver telefone de jeito nenhum, registrando no terminal.
// Onde a midia +18 e entregue quando o comando vem de um grupo:
// 'grupo' (padrao, pedido do dono: manda no grupo mesmo) ou 'pv'
// (redireciona pro privado de quem pediu). O dono troca com
// $midia18 grupo/pv. No PV, sempre no PV.
function modoMidia18(){
  try{ return (db.read('midia18.json',{modo:'grupo'})||{}).modo==='pv'?'pv':'grupo'; }
  catch(e){ return 'grupo'; }
}
function setModoMidia18(modo){ db.write('midia18.json',{modo:modo==='pv'?'pv':'grupo'}); }
async function destinoPV(sock,msg){
  const jid=(msg&&msg.key&&msg.key.remoteJid)||'';
  if(!jid.endsWith('@g.us')){
    const pv=idDoRemetente(msg,sock)||normalizarJid(jid)||jid;
    return {grupo:false, origemGrupo:false, modo:'pv', pv, aviso:null};
  }
  if(modoMidia18()==='grupo'){
    // Entrega no proprio grupo: sem aviso de PV, citando o pedido.
    return {grupo:false, origemGrupo:true, modo:'grupo', pv:jid, aviso:null};
  }
  const aviso='🔞 Te mandei no PV, olha lá 👀';
  const sender=idDoRemetente(msg,sock);
  if(sender&&sender.endsWith('@s.whatsapp.net')) return {grupo:true, origemGrupo:true, modo:'pv', pv:sender, aviso};
  // So LID (ou nada): procura o telefone nos participantes do grupo.
  if(sender){
    try{
      const {metadata}=require('./grupo');
      const meta=await comTimeout(metadata(sock,jid),8000,'buscar participantes do grupo');
      const alvo=digitosDe(sender);
      const part=((meta&&meta.participants)||[]).find(p=>
        [p.id,p.lid,p.participantAlt].some(x=>x&&digitosDe(x)===alvo));
      if(part){
        const tel=[part.phoneNumber,part.id,part.participantAlt]
          .map(normalizarJid).find(x=>x&&x.endsWith('@s.whatsapp.net'));
        if(tel) return {grupo:true, origemGrupo:true, modo:'pv', pv:tel, aviso};
      }
    }catch(e){
      console.log('⚠️ +18: não consegui buscar o telefone de quem pediu no grupo ('+(e&&e.message||e)+'), vou tentar pelo LID mesmo.');
    }
    console.log('⚠️ +18: quem pediu só tem LID, sem telefone conhecido; mandando pro PV pelo LID mesmo.');
    return {grupo:true, origemGrupo:true, modo:'pv', pv:sender, aviso};
  }
  console.log('⚠️ +18: não consegui identificar quem pediu no grupo; sem destino de PV.');
  return {grupo:true, origemGrupo:true, modo:'pv', pv:null, aviso};
}
const AVISO_FALHA_PV='⚠️ Não consegui te mandar no PV 😅\nMe chama no privado com um "oi" e tenta o comando de novo, que aí destrava!';
const AVISO_FALHA_GRUPO='⚠️ Não consegui mandar a mídia aqui agora 😅\nTenta o comando de novo daqui a pouco!';
// Entrega no PV sem nunca ficar em silencio: sucesso avisa no grupo
// ("te mandei no PV"); falha avisa no grupo com a dica do "oi" e
// registra o motivo real no terminal. Devolve true/false.
async function entregarPV(sock,msg,d,content){
  try{
    if(!d||!d.pv) throw new Error('destino de PV nao identificado');
    await comTimeout(sock.sendMessage(d.pv,content,d.grupo?{}:{quoted:msg}),30000,'enviar pro PV');
  }catch(e){
    console.log('❌ +18: falha ao entregar a mídia: '+(e&&e.message||e));
    try{ await sock.sendMessage(msg.key.remoteJid,{text:(d&&d.modo==='pv'&&d.grupo)?AVISO_FALHA_PV:AVISO_FALHA_GRUPO},{quoted:msg}); }catch(e2){}
    return false;
  }
  if(d.grupo){
    try{ await sock.sendMessage(msg.key.remoteJid,{text:d.aviso},{quoted:msg}); }catch(e){}
  }
  return true;
}
// Texto pro PV (sem citar a mensagem do grupo). Devolve true/false
// e registra a falha no terminal; quem chama avisa o grupo.
async function responderPV(sock,msg,texto,dPronto){
  const d=dPronto||await destinoPV(sock,msg);
  try{
    if(!d.pv) throw new Error('destino de PV nao identificado');
    await comTimeout(sock.sendMessage(d.pv,{text:texto}),20000,'enviar texto pro PV');
    return true;
  }catch(e){
    console.log('❌ +18: falha ao mandar texto pro PV: '+(e&&e.message||e));
    return false;
  }
}
async function avisarFalhaPV(sock,msg,d){
  const texto=(d&&d.modo==='pv'&&d.grupo)?AVISO_FALHA_PV:AVISO_FALHA_GRUPO;
  try{ await sock.sendMessage(msg.key.remoteJid,{text:texto},{quoted:msg}); }catch(e){}
}
const CAB18='🔞 *+18 — so para maiores de 18 anos.*\n\n';
// Cadeia completa dos comandos de VIDEO +18 ($porn, $videomiakhalifa,
// $peito, $boquete, $onlyfans, $amadora): RedGifs video NORMAL ->
// Eporner thumb + link -> foto de reserva -> texto com link.
// Teto de tempo pra cadeia inteira: etapa que estoura cai pra
// reserva seguinte, nunca fica pendurado nem em silencio.
async function enviarVideo18(sock,msg,opts){
  const d=await destinoPV(sock,msg);
  const termo=opts.termo;
  const nomeBusca=opts.nomeBusca||termo;
  const linkBusca='https://www.pornhub.com/video/search?search='+encodeURIComponent(nomeBusca);
  // Orcamento por fase (v2.19.5): a tentativa de VIDEO da reserva
  // comia todo o tempo restante e a capa nunca era tentada — era
  // assim que caia pra texto+link com a fonte viva. Agora cada
  // fase tem teto e a capa tem tempo reservado garantido.
  const deadline=Date.now()+150000; // teto total da cadeia
  let erroEntrega=false;
  // 1) RedGifs (busca + download + conversao, teto de 45s)
  try{
    const chaveVideo='video:'+String(opts.nomeBusca||termo).toLowerCase();
    const v=await comTimeout(redgifsVideoValido(termo,40,{chaveHistorico:chaveVideo,termos:opts.termos,limiteTempoMs:40000}),45000,'buscar/baixar video');
    if(v){
      const durTxt=v.duracao?'\n⏱️ Duração: '+Math.floor(v.duracao/60)+':'+String(Math.round(v.duracao%60)).padStart(2,'0'):'';
      const legenda=opts.tituloVideo?opts.tituloVideo(v):(CAB18+'🎬 *'+nomeBusca+'*\n'+v.titulo+durTxt+'\n🔗 Ver: '+v.pagina+'\n🎲 Quer outro? Manda o comando de novo que eu sorteio um diferente!');
      // v.buf já vem normalizado e provado; original quebrado nunca sai.
      if(await entregarPV(sock,msg,d,{video:v.buf,mimetype:'video/mp4',caption:legenda})){ registrarHistorico18(chaveVideo,v.id); return 'video'; }
      erroEntrega=true; // destino/envio falhou: reservas no mesmo PV nao adiantam
    }else{
      console.log('⚠️ +18: RedGifs sem video valido pra "'+nomeBusca+'", tentando reservas.');
    }
  }catch(e){ console.log('⚠️ +18: RedGifs nao entregou ('+(e&&e.message||e)+'), tentando reservas.'); }
  // 2) Reservas fortes em PARALELO: Eporner + RedTube (API nova).
  // Candidatas pontuadas pelo nome; video de verdade so numa
  // tentativa com teto proprio e 30s reservados pra capa depois.
  if(!erroEntrega&&restante(deadline)>10000){
    const chaveReserva='reserva18:'+String(nomeBusca).toLowerCase();
    const [ep,rt]=await Promise.all([
      comTimeout(epornerCandidatos(termo,nomeBusca,chaveReserva),18000,'buscar Eporner').catch(()=>[]),
      comTimeout(redtubeCandidatos(termo,nomeBusca,chaveReserva),18000,'buscar RedTube').catch(()=>[]),
    ]);
    const candidatas=[...(ep||[]),...(rt||[])]
      .filter((c,i,a)=>c&&c.url&&a.findIndex(x=>x.url===c.url)===i)
      .sort((a,b)=>(b.forte-a.forte)||(b.notaNome-a.notaNome)||(b.nota-a.nota));
    console.log('🔞 +18 reserva "'+nomeBusca+'": Eporner '+(ep||[]).length+' candidata(s), RedTube '+(rt||[]).length+' candidata(s).');
    // 2a) Video de verdade: UMA tentativa, so com folga de sobra
    // depois dela pra capa. Duracao media prefere (cabe no Whats).
    const alvoVideo=candidatas.find(c=>c.forte&&c.segundos>=45&&c.segundos<=1200)
      ||candidatas.find(c=>c.forte&&c.segundos<=1800);
    if(alvoVideo&&restante(deadline)>55000){
      const tetoVideo=Math.min(45000,restante(deadline)-30000);
      try{
        const {baixarGenerico}=require('./youtube');
        const v=await comTimeout(
          baixarGenerico(alvoVideo.url,{modo:'video',tetoMs:tetoVideo,resolucaoMs:15000}),
          tetoVideo+10000,'baixar video reserva').catch(()=>null);
        if(v&&v.buf){
          const legenda=opts.tituloVideo?opts.tituloVideo({titulo:alvoVideo.titulo,pagina:alvoVideo.url,duracao:v.segundos||alvoVideo.segundos}):(CAB18+'🎬 *'+nomeBusca+'*\n'+alvoVideo.titulo+(alvoVideo.duracao?'\n⏱️ Duração: '+alvoVideo.duracao:'')+'\n🔗 Ver: '+alvoVideo.url+'\n🎲 Quer outro? Manda o comando de novo!');
          if(await entregarPV(sock,msg,d,{video:v.buf,mimetype:'video/mp4',caption:legenda})){ registrarHistorico18(alvoVideo.chaveHistorico,alvoVideo.id); return alvoVideo.fonte+'-video'; }
          erroEntrega=true;
        }else{
          console.log('⚠️ +18: video da reserva ('+alvoVideo.fonte+') nao baixou no teto, vai de capa+link.');
        }
      }catch(e){ console.log('⚠️ +18: video reserva falhou ('+(e&&e.message||e)+'), vai de capa+link.'); }
    }
    // 2b) Capa + link: tenta candidata por candidata e thumb por
    // thumb. Texto+link so se NENHUMA capa baixar.
    if(!erroEntrega){
      let tentadas=0;
      for(const cand of candidatas){
        if(tentadas>=8||restante(deadline)<4000) break;
        tentadas++;
        for(const thumbUrl of (cand.thumbs&&cand.thumbs.length?cand.thumbs:[cand.thumb]).filter(Boolean).slice(0,3)){
          if(restante(deadline)<4000) break;
          const img=await baixarFoto18(thumbUrl,12000);
          if(!img){ console.log('⚠️ +18: capa nao baixou ('+cand.fonte+'), tentando a proxima.'); continue; }
          const legenda=CAB18+'🎬 '+cand.titulo+(cand.duracao?'\n⏱️ Duração: '+cand.duracao:'')+'\n▶️ Assiste aqui: '+cand.url;
          if(await entregarPV(sock,msg,d,{image:img,caption:legenda})){ registrarHistorico18(cand.chaveHistorico,cand.id); return cand.fonte; }
          erroEntrega=true; break;
        }
        if(erroEntrega) break;
      }
    }
  }
  // 3) Foto de reserva
  if(!erroEntrega&&restante(deadline)>8000){
    const candidatas=await comTimeout(fotos18Candidatas(opts.catWaifu,6,'foto18'),orcamento(deadline,25000),'buscar foto de reserva').catch(()=>[]);
    for(const foto of candidatas||[]){
      if(restante(deadline)<4000) break;
      const img=await baixarFoto18(foto.url,12000);
      if(!img) continue;
      const legenda=CAB18+'Não achei vídeo de "'+nomeBusca+'" agora 😅\nSegue uma foto +18 de reserva pra não ficar de mãos vazias 📸\n🔗 Buscar "'+nomeBusca+'": '+linkBusca;
      if(await entregarPV(sock,msg,d,{image:img,caption:legenda})){ registrarHistorico18('foto18',foto.url); return 'foto'; }
      erroEntrega=true; break;
    }
  }
  if(erroEntrega) return 'falha-pv'; // grupo ja foi avisado pelo entregarPV
  console.log('❌ +18: nenhuma fonte entregou "'+nomeBusca+'" (RedGifs/Eporner/RedTube/foto), caindo pra texto+link.');
  await sock.sendMessage(msg.key.remoteJid,{text:CAB18+'Nenhuma fonte +18 entregou agora 😅\nCausa provável: '+causa18()+'.\nMas você pode buscar "'+nomeBusca+'" aqui: '+linkBusca+'\nTenta o comando de novo daqui a pouco!'}, {quoted:msg});
  return 'texto';
}
// Mapa das interacoes picantes: cada comando busca o GIF CERTO da
//quela acao, com termos especificos, filtro de titulo e reserva
// de foto so da mesma categoria — nada de GIF de sexo no $chupar.
// (A reserva antiga sorteava de todas as categorias e embaralhava.)
const MAPA_GIF18={
  sexo:    { termos:['couple sex','missionary sex','passionate sex'], filtro:['sex','missionary','couple','fuck','intercourse','vaginal'], waifu:'waifu', nekos:'lewd', danbooru:'sex' },
  foder:   { termos:['hardcore fucking','doggy style sex','rough sex'], filtro:['fuck','doggy','sex'], waifu:'waifu', nekos:'lewd', danbooru:'sex' },
  chupar:  { termos:['blowjob','deepthroat','sucking dick'], filtro:['blowjob','deepthroat','suck','fellatio','oral'], waifu:'blowjob', nekos:'lewd', danbooru:'fellatio' },
  oral:    { termos:['oral sex','pussy eating','cunnilingus','blowjob'], filtro:['oral','blowjob','cunnilingus','eating','suck'], waifu:'blowjob', nekos:'lewd', danbooru:'fellatio' },
  anal:    { termos:['anal sex','anal fuck','ass fucking'], filtro:['anal'], waifu:'waifu', nekos:'lewd', danbooru:'anal' },
  cavalgar:{ termos:['cowgirl riding','riding dick','girl on top'], filtro:['cowgirl','riding','on top','reverse cowgirl'], waifu:'waifu', nekos:'lewd', danbooru:'cowgirl_position' },
  gozar:   { termos:['cumshot','orgasm','creampie cum'], filtro:['cum','orgasm','creampie','cumshot','ejaculat'], waifu:'waifu', nekos:'lewd', danbooru:'cum' },
  dominar: { termos:['femdom domination','bdsm domination','dominant woman'], filtro:['domin','femdom','bdsm'], waifu:'waifu', nekos:'lewd', danbooru:'femdom' },
  amarrar: { termos:['bondage tied','shibari bondage','tied up bondage'], filtro:['bondage','tied','shibari'], waifu:'trap', nekos:'lewd', danbooru:'bondage' },
  surra:   { termos:['spanking ass','spanked','paddle spanking'], filtro:['spank','paddle','slapping ass'], waifu:'neko', nekos:'spank', danbooru:'spanking' },
  lamber:  { termos:['pussy licking','licking pussy','oral licking'], filtro:['lick'], waifu:'blowjob', nekos:'lewd', danbooru:'fellatio' },
  beijopescoco: {'termos':['kissing neck','neck kiss','kiss on neck'],'filtro':['neck','kiss'],'waifu':'waifu','nekos':'lewd'},
  chupao: {'termos':['hickey neck','neck sucking','love bite'],'filtro':['hickey','neck','bite'],'waifu':'waifu','nekos':'lewd'},
  arranhar: {'termos':['scratching back','nails scratching','back scratch'],'filtro':['scratch','nail','back'],'waifu':'waifu','nekos':'lewd'},
  puxarcabelo: {'termos':['hair pulling','pulling hair','hair pull'],'filtro':['hair'],'waifu':'waifu','nekos':'lewd'},
  encoxar: {'termos':['dry humping','grinding ass','humping'],'filtro':['hump','grind'],'waifu':'waifu','nekos':'lewd'},
  rebolar: {'termos':['twerking','twerk dance','ass shaking'],'filtro':['twerk','shaking'],'waifu':'waifu','nekos':'lewd'},
  striptease: {'termos':['striptease','stripping clothes','strip dance'],'filtro':['strip'],'waifu':'waifu','nekos':'lewd'},
  massagem18: {'termos':['erotic massage','sensual massage','oil massage'],'filtro':['massage'],'waifu':'waifu','nekos':'lewd'},
  banhojunto: {'termos':['couple shower','shower sex','bathing together'],'filtro':['shower','bath'],'waifu':'waifu','nekos':'lewd'},
  conchinha: {'termos':['spooning cuddle','cuddling in bed','couple cuddling'],'filtro':['spoon','cuddl','bed'],'waifu':'waifu','nekos':'lewd'},
  sussurrar: {'termos':['whispering ear','dirty talk','whisper seduction'],'filtro':['whisper','dirty talk','ear'],'waifu':'waifu','nekos':'lewd'},
  seduzir: {'termos':['seducing','seduction','seductive woman'],'filtro':['seduc'],'waifu':'waifu','nekos':'lewd'},
  despir: {'termos':['undressing','taking clothes off','undressed'],'filtro':['undress','clothes off'],'waifu':'waifu','nekos':'lewd'},
  vendar: {'termos':['blindfold bondage','blindfolded','blindfold sex'],'filtro':['blindfold'],'waifu':'trap','nekos':'lewd'},  gelo: {'termos':["ice cube body", "ice play erotic", "ice on skin"],'filtro':["ice"],'waifu':'waifu','nekos':'lewd'},
  morango: {'termos':["strawberry erotic", "eating strawberry sexy", "strawberry lips"],'filtro':["strawberry"],'waifu':'waifu','nekos':'lewd'},
  chantilly: {'termos':["whipped cream body", "cream on body erotic", "whipped cream sexy"],'filtro':["cream", "whipped"],'waifu':'waifu','nekos':'lewd'},
  espelho: {'termos':["mirror sex", "sex in front of mirror", "mirror erotic"],'filtro':["mirror"],'waifu':'waifu','nekos':'lewd'},
  banheira: {'termos':["bathtub couple", "bath sex", "couple bath erotic"],'filtro':["bath", "bathtub"],'waifu':'waifu','nekos':'lewd'},
  nocarro: {'termos':["car sex", "sex in car", "backseat sex"],'filtro':["car", "backseat"],'waifu':'waifu','nekos':'lewd'},
  lapdance: {'termos':["lap dance", "lapdance stripper", "private lap dance"],'filtro':["lap"],'waifu':'waifu','nekos':'lewd'},
  cosplay18: {'termos':["cosplay sex", "erotic cosplay", "cosplay girl erotic"],'filtro':["cosplay"],'waifu':'waifu','nekos':'lewd'},
};
// Nota de casamento GIF x acao: tag exata do RedGifs vale mais,
// titulo vale menos. Nota 0 = nao e a acao pedida e NAO entra
// (antes, filtro vazio caia pro pool inteiro: GIF nada a ver).
function scoreGif18(g,mapa){
  const tags=(g.tags||[]).map(t=>String(t).toLowerCase());
  const titulo=String(g.titulo||'').toLowerCase();
  let nota=0;
  for(const f of (mapa.filtro||[])){
    if(tags.some(t=>t===f||t.includes(f))) nota+=3;
    else if(titulo.includes(f)) nota+=1;
  }
  return nota;
}
// Foto de reserva SO da categoria do comando (danbooru/konachan
// da acao + nekos da mesma categoria + poster do RedGifs).
// waifu.pics so entra se nada mais entregar (reserva tardia,
// DNS bloqueado na operadora dele — v2.19.7).
async function fotoReservaGif18(mapa,chaveHistorico){
  const candidatas=[];
  const tarefas=[];
  if(mapa.danbooru){
    tarefas.push((async()=>{
      for(const foto of embaralhar(await danbooruFotos(mapa.danbooru,10))){
        if(!jaEnviado18(chaveHistorico,foto.url)) candidatas.push(foto);
      }
    })().catch(()=>{}));
    tarefas.push((async()=>{
      for(const foto of embaralhar(await konachanFotos(mapa.danbooru,10))){
        if(!jaEnviado18(chaveHistorico,foto.url)) candidatas.push(foto);
      }
    })().catch(()=>{}));
  }
  const fontes=[];
  if(mapa.nekos) fontes.push({fonte:'nekos/'+mapa.nekos,buscar:()=>nekosCategoria(mapa.nekos)});
  fontes.push({fonte:'nekosapi',buscar:()=>nekosApiFoto()});
  for(const fonte of fontes){
    tarefas.push((async()=>{
      const url=await fonte.buscar();
      if(url&&!jaEnviado18(chaveHistorico,url)) candidatas.push({url,fonte:fonte.fonte});
    })().catch(()=>{}));
  }
  await Promise.all(tarefas); // paralelo: fonte morta nao segura as outras
  if(!candidatas.length&&mapa.waifu){
    try{
      const url=await waifuNsfw(mapa.waifu);
      if(url&&!jaEnviado18(chaveHistorico,url)) candidatas.push({url,fonte:'waifu/'+mapa.waifu});
    }catch(e){}
  }
  if(!candidatas.length){
    for(const termo of mapa.termos){
      try{
        const lista=await redgifsSearch(termo,20);
        for(const g of embaralhar(lista)){
          const url=g.preview||g.poster;
          if(url&&!jaEnviado18(chaveHistorico,url)) candidatas.push({url,fonte:'redgifs/'+termo});
          if(candidatas.length>=4) break;
        }
      }catch(e){}
      if(candidatas.length) break;
    }
  }
  return candidatas;
}
// GIF +18 das interacoes picantes: GIF DE VERDADE em loop
// (gifPlayback), leve (<2MB, ~480px, poucos segundos) e abrindo
// sozinho — nada de video pesado pra baixar. Baixa o SD de cada
// resultado do RedGifs, comprime/corta com ffmpeg e valida o
// tamanho; nao coube ou falhou, tenta o proximo resultado e
// depois a foto de reserva (waifu.pics -> nekos.life) e o texto.
// Nunca manda o arquivo grande original.
async function enviarGif18(sock,msg,chave,texto,catWaifu,mentions){
  const mapa=MAPA_GIF18[chave]||{termos:[chave],filtro:[],waifu:catWaifu,nekos:null};
  const d=await destinoPV(sock,msg);
  const cab='🔞 *+18 — so para maiores de 18 anos, com consentimento.*\n\n';
  // Mencao so renderiza o nome no chat onde a pessoa esta (grupo).
  const mencoes=(mentions&&mentions.length&&d.pv===msg.key.remoteJid)?{mentions}:{};
  // Orcamento por fase (v2.19.5): busca em serie com fonte morta
  // comia os 45s e caia pra texto puro sem GIF. Agora buscas em
  // paralelo, teto por fase e reserva animada antes da foto.
  const deadline=Date.now()+90000;
  let erroEntrega=false;
  const entregarGif=async(leve,idHistorico)=>{
    if(await entregarPV(sock,msg,d,{video:leve,mimetype:'video/mp4',gifPlayback:true,caption:cab+texto,...mencoes})){
      registrarHistorico18('gif:'+chave,idHistorico); return true;
    }
    erroEntrega=true; return false;
  };
  // 1) RedGifs: termos da acao em PARALELO, so GIF que casa com
  // a acao (tag/titulo). Sem casamento, nunca GIF de outra coisa.
  try{
    const buscas=await Promise.all(mapa.termos.slice(0,3).map(t=>
      comTimeout(redgifsSearch(t,40),15000,'buscar gif').catch(()=>[])));
    const pool=buscas.flat();
    const base=pool.filter(g=>scoreGif18(g,mapa)>0);
    console.log('🔞 +18 gif "'+chave+'": RedGifs '+pool.length+' resultado(s), '+base.length+' da acao.');
    const lista=base.map(g=>{
      const dur=Number(g.duracao)||0;
      const notaDuracao=dur>=4&&dur<=35?2:dur>0&&dur<=60?1:0;
      const repetido=jaEnviado18('gif:'+chave,g.id||g.pagina)?-10:0;
      return {g,nota:repetido+notaDuracao+scoreGif18(g,mapa)+Math.random()*1.6};
    }).sort((a,b)=>b.nota-a.nota).map(x=>x.g);
    let tentativas=0;
    for(const g of lista){
      if(tentativas>=3||restante(deadline)<35000) break; // reserva tempo pras fases seguintes
      const url=g.sd||g.gif;
      if(!url) continue;
      tentativas++;
      const bruto=await baixarBruto18(url,20000);
      if(!bruto){ console.log('⚠️ +18: download do GIF falhou, tentando o proximo.'); continue; }
      const leve=await comTimeout(comprimirGifMp4(bruto,25000),30000,'comprimir gif').catch(()=>null);
      if(!leve){ console.log('⚠️ +18: GIF nao coube leve (<2MB), tentando o proximo.'); continue; }
      if(await entregarGif(leve,g.id||g.pagina)) return 'gif';
      break;
    }
  }catch(e){ console.log('⚠️ +18: GIF do RedGifs nao entregou ('+(e&&e.message||e)+'), tentando reserva animada.'); }
  // 2) Animado da acao (Danbooru v2.19.5 + Konachan v2.19.7,
  // em paralelo): gif/mp4 leve da tag, comprimido pra loop.
  if(!erroEntrega&&restante(deadline)>15000){
    try{
      const tag=mapa.danbooru||String((mapa.filtro||[])[0]||'sex').replace(/ /g,'_');
      const [doDanbooru,doKonachan]=await Promise.all([
        comTimeout(danbooruAnimados(tag,6),15000,'buscar animado reserva').catch(()=>[]),
        comTimeout(konachanAnimados(tag,6),15000,'buscar animado reserva').catch(()=>[]),
      ]);
      const animados=embaralhar([...(doDanbooru||[]),...(doKonachan||[])]);
      console.log('🔞 +18 gif "'+chave+'": animado reserva '+animados.length+' candidato(s) ('+tag+').');
      let tentativas=0;
      for(const cand of animados){
        if(tentativas>=3||restante(deadline)<12000) break;
        if(jaEnviado18('gif:'+chave,cand.id)) continue;
        tentativas++;
        const bruto=await baixarBruto18(cand.url,25000);
        if(!bruto){ console.log('⚠️ +18: animado reserva nao baixou, tentando o proximo.'); continue; }
        const leve=await comTimeout(comprimirGifMp4(bruto,25000),30000,'comprimir animado').catch(()=>null);
        if(!leve){ console.log('⚠️ +18: animado reserva nao coube leve, tentando o proximo.'); continue; }
        if(await entregarGif(leve,cand.id)) return 'gif-reserva';
        break;
      }
    }catch(e){ console.log('⚠️ +18: animado reserva falhou ('+(e&&e.message||e)+'), tentando foto.'); }
  }
  // 3) Foto da acao (danbooru/waifu/nekos/nekosapi em paralelo)
  if(!erroEntrega&&restante(deadline)>6000){
    const candidatas=await comTimeout(fotoReservaGif18(mapa,'gif:'+chave),orcamento(deadline,20000),'buscar foto de reserva').catch(()=>[]);
    for(const foto of candidatas||[]){
      if(restante(deadline)<4000) break;
      const img=await baixarFoto18(foto.url,12000);
      if(!img) continue;
      if(await entregarPV(sock,msg,d,{image:img,caption:cab+texto,...mencoes})){ registrarHistorico18('gif:'+chave,foto.url); return 'foto'; }
      erroEntrega=true; break;
    }
  }
  if(erroEntrega){
    await sock.sendMessage(msg.key.remoteJid,{text:cab+texto,...(mentions&&mentions.length?{mentions}:{})},{quoted:msg});
    return 'falha-pv';
  }
  console.log('❌ +18: nenhuma fonte entregou GIF/foto de "'+chave+'", caindo pra texto.');
  await sock.sendMessage(msg.key.remoteJid,{text:cab+texto+'\n\n⚠️ O GIF não carregou — causa provável: '+causa18()+'.',...(mentions&&mentions.length?{mentions}:{})},{quoted:msg});
  return 'texto';
}
module.exports={waifuNsfw,nekosLewd,nekosCategoria,danbooruFotos,danbooruAnimados,konachanFotos,konachanAnimados,nekosApiFoto,baixarBruto18,epornerCandidatos,redtubeCandidatos,pontuarNome18,epornerCombina,scoreGif18,foto18Reserva,fotos18Candidatas,baixarFoto18,redgifsSearch,epornerBuscar,destinoPV,responderPV,entregarPV,avisarFalhaPV,modoMidia18,setModoMidia18,baixarVideo,redgifsVideoValido,enviarGif18,enviarVideo18,registrarHistorico18,jaEnviado18,ordenarCandidatosVideo,embaralhar,hashCurto,TERMOS_FOTO_18,MAPA_GIF18};
