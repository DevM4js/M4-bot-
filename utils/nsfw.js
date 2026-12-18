// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const axios=require('axios');
const apis=require('./apis');
const {normalizarVideoWhatsappInfo,comprimirGifMp4}=require('./video');
const crypto=require('crypto');
const {idDoRemetente,normalizarJid,digitosDe}=require('./identidade');
const db=require('./db');
// APIs +18 GRATIS, sem chave (testadas):
// - RedGifs: token temporario gratis em /v2/auth/temporary (sem chave), depois busca em /v2/gifs/search
// - Eporner: API publica /api/v2/video/search (thumb + link; o MP4
//   direto do CDN deles bloqueia, entao nao tentamos baixar o arquivo)
// - waifu.pics NSFW: https://api.waifu.pics/nsfw/{waifu,neko,trap,blowjob}
// - nekos.life: GET /api/v2/img/lewd devolve {url} (foto de reserva)
// REGRA DE OURO: comando +18 NUNCA volta de maos vazias. A cadeia e
// RedGifs video -> Eporner thumb+link -> waifu.pics foto ->
// nekos.life foto -> texto com link de busca. A midia e entregue
// onde o comando foi usado (grupo ou PV); o dono pode mandar pro
// PV com $midia18 pv.
const espera=ms=>new Promise(r=>setTimeout(r,ms));
// Teto de tempo: nenhuma etapa (nem a cadeia inteira) pode ficar
// pendurada minutos no celular. Estourou, cai pra reserva seguinte.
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
  const cats=['waifu','neko','trap','blowjob'];
  const c=cats.includes(cat)?cat:cats[Math.floor(Math.random()*cats.length)];
  const r=await axios.get(apis.get('waifu')+'/nsfw/'+c,{timeout:8000});
  if(!r.data||!r.data.url) throw new Error('waifu sem url');
  return r.data.url;
}
async function nekosCategoria(cat){
  const r=await axios.get(apis.get('nekos')+'/api/v2/img/'+cat,{timeout:8000});
  if(!r.data||!r.data.url) throw new Error('nekos sem url');
  return r.data.url;
}
async function nekosLewd(){ return nekosCategoria('lewd'); }
// Banco de fotos +18: muitas categorias em 2 APIs + posters do
// RedGifs por termo. Nada de uma fonte só repetindo.
const CATS_WAIFU_18=['blowjob','waifu','neko','trap'];
const CATS_NEKOS_18=['lewd','boobs','cum','blowjob','anal','pussy','hentai','feet','lesbian','spank'];
const TERMOS_FOTO_18=['blowjob','boobs','pussy','ass','nude','amateur','milf','latina','ebony','asian','blonde','brunette','lesbian','threesome','creampie','cumshot','deepthroat','riding','doggy style','missionary','anal','oral','masturbation','orgasm','squirting','big tits','big ass','onlyfans','brazilian','redhead','tattoo','lingerie','shower','pool','beach nude','homemade','couple','wife','girlfriend','stepsister','teacher','nurse','maid','cosplay nude','hentai','anime nude'];
function planosFoto18(catWaifu){
  const planos=[];
  for(const c of CATS_WAIFU_18) planos.push({fonte:'waifu/'+c,buscar:()=>waifuNsfw(c)});
  for(const c of CATS_NEKOS_18) planos.push({fonte:'nekos/'+c,buscar:()=>nekosCategoria(c)});
  for(const t of TERMOS_FOTO_18) planos.push({fonte:'redgifs/'+t,termo:t});
  const ordenados=embaralhar(planos);
  if(catWaifu){
    const i=ordenados.findIndex(x=>x.fonte==='waifu/'+catWaifu);
    if(i>0){ const [x]=ordenados.splice(i,1); ordenados.unshift(x); }
  }
  return ordenados;
}
// Junta candidatas de várias fontes (sem repetir URL nem as do
// histórico), pra quem chama tentar uma a uma até uma prestar.
async function fotos18Candidatas(catWaifu,limite,chaveHistorico){
  const chave=chaveHistorico||'foto18';
  const achadas=[]; const vistas=new Set();
  const planos=planosFoto18(catWaifu);
  let tentativas=0;
  for(const plano of planos){
    if(achadas.length>=(limite||8)||tentativas>=18) break;
    tentativas++;
    try{
      if(plano.termo){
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
async function baixarFoto18(url){
  try{
    const r=await axios.get(url,{responseType:'arraybuffer',timeout:20000,maxContentLength:12*1024*1024,maxBodyLength:12*1024*1024,headers:{'User-Agent':'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36'}});
    const buf=Buffer.from(r.data);
    if(buf.length<8000) return null;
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
  // O token do RedGifs fica preso ao IP que pediu. Na rede movel a
  // operadora troca o IP entre uma requisicao e outra, entao a busca
  // pode dar 401 mesmo com token novo. Por isso: ate 3 tentativas,
  // com token novo a cada 401 e uma esperinha curta entre elas.
  // Erro de rede/timeout tambem tenta de novo (rede movel lenta).
  let ultimoErro=null;
  for(let tentativa=1; tentativa<=3; tentativa++){
    try{
      if(!rgToken || Date.now()-rgTokenAt>20*60*1000) await rgNovoToken();
      const ordens=['trending','latest','top','best','new'];
      const ordem=ordens[Math.floor(Math.random()*ordens.length)];
      const pagina=1+Math.floor(Math.random()*8);
      const r=await axios.get(apis.get('redgifs')+'/v2/gifs/search',{params:{query:query,order:ordem,count:count||40,page:pagina},headers:{Authorization:'Bearer '+rgToken},timeout:12000});
      return (r.data.gifs||[]).map(g=>({id:g.id,titulo:g.title||query, duracao:Number(g.duration)||0, largura:g.width||0, altura:g.height||0, gif:(g.urls&&g.urls.hd)||(g.urls&&g.urls.sd)||g.url, hd:(g.urls&&g.urls.hd)||null, sd:(g.urls&&g.urls.sd)||null, pagina:'https://www.redgifs.com/watch/'+g.id, preview:(g.urls&&g.urls.poster)||null, poster:(g.urls&&g.urls.poster)||null}));
    }catch(e){
      ultimoErro=e;
      const status=e.response&&e.response.status;
      if(status===401){ rgToken=null; } // forca token novo na proxima
      else if(status && status<500 && status!==429) throw e; // erro definitivo
      if(tentativa<3) await espera(800*tentativa);
    }
  }
  throw ultimoErro||new Error('redgifs falhou');
}
// Baixa um video e confere se e um MP4 valido (atom 'ftyp').
// O bot antes mandava so a URL e o WhatsApp as vezes recebia o arquivo
// estragado ("algo errado com o arquivo de video"). Baixando antes, a
// gente so manda o video se ele estiver inteiro.
async function baixarVideo(url){
  try{
    const r=await axios.get(url,{responseType:'arraybuffer',timeout:25000,maxContentLength:32*1024*1024,maxBodyLength:32*1024*1024,headers:{'User-Agent':'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36'}});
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
async function epornerBuscar(termo,chaveHistorico){
  const chave=chaveHistorico||('eporner:'+String(termo).toLowerCase());
  try{
    const pagina=1+Math.floor(Math.random()*10);
    const ordens=['most-popular','latest','top-rated','most-viewed'];
    const r=await axios.get(apis.get('eporner')+'/api/v2/video/search/',{params:{query:termo,per_page:30,page:pagina,order:ordens[Math.floor(Math.random()*ordens.length)],format:'json'},timeout:12000,headers:{'User-Agent':'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36'}});
    const videos=((r.data&&r.data.videos)||[]).filter(v=>v&&v.url&&v.default_thumb);
    const pontuados=videos.map(v=>{
      let seg=0;
      if(typeof v.length_min==='string'&&v.length_min.includes(':')){
        const partes=v.length_min.split(':').map(Number);
        seg=partes.reduce((a,n)=>a*60+(n||0),0);
      }else if(v.length_min) seg=Number(v.length_min)*60||0;
      const repetido=jaEnviado18(chave,v.url)?-10:0;
      return {v,seg,nota:repetido+Math.min(seg,1800)/1800*2+Math.random()*1.6};
    }).sort((a,b)=>b.nota-a.nota);
    const escolhido=pontuados[0];
    if(!escolhido) return null;
    const v=escolhido.v;
    let duracao='';
    if(typeof v.length_min==='string'&&v.length_min.includes(':')) duracao=v.length_min;
    else if(v.length_min) duracao=v.length_min+' min';
    return {titulo:v.title||termo, url:v.url, thumb:v.default_thumb, duracao, id:v.url, chaveHistorico:chave};
  }catch(e){ return null; }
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
  const deadline=Date.now()+150000; // teto total: busca longa + conversão valem a espera
  let erroEntrega=false;
  // 1) RedGifs (busca + download + conversao, tudo com orcamento)
  try{
    const chaveVideo='video:'+String(opts.nomeBusca||termo).toLowerCase();
    const v=await comTimeout(redgifsVideoValido(termo,40,{chaveHistorico:chaveVideo,termos:opts.termos,limiteTempoMs:orcamento(deadline,120000)}),orcamento(deadline,125000),'buscar/baixar video');
    if(v){
      const durTxt=v.duracao?'\n⏱️ Duração: '+Math.floor(v.duracao/60)+':'+String(Math.round(v.duracao%60)).padStart(2,'0'):'';
      const legenda=opts.tituloVideo?opts.tituloVideo(v):(CAB18+'🎬 *'+nomeBusca+'*\n'+v.titulo+durTxt+'\n🔗 Ver: '+v.pagina+'\n🎲 Quer outro? Manda o comando de novo que eu sorteio um diferente!');
      // v.buf já vem normalizado e provado; original quebrado nunca sai.
      if(await entregarPV(sock,msg,d,{video:v.buf,mimetype:'video/mp4',caption:legenda})){ registrarHistorico18(chaveVideo,v.id); return 'video'; }
      erroEntrega=true; // destino/envio falhou: reservas no mesmo PV nao adiantam
    }
  }catch(e){ console.log('⚠️ +18: RedGifs nao entregou ('+(e&&e.message||e)+'), tentando reserva.'); }
  // 2) Eporner thumb + link
  if(!erroEntrega&&restante(deadline)>5000){
    const ep=await comTimeout(epornerBuscar(termo,'eporner:'+String(opts.nomeBusca||termo).toLowerCase()),orcamento(deadline,15000),'buscar reserva').catch(()=>null);
    if(ep){
      const legenda=CAB18+'🎬 '+ep.titulo+(ep.duracao?'\n⏱️ Duração: '+ep.duracao:'')+'\n▶️ Assiste aqui: '+ep.url;
      if(await entregarPV(sock,msg,d,{image:{url:ep.thumb},caption:legenda})){ registrarHistorico18(ep.chaveHistorico,ep.id); return 'eporner'; }
      erroEntrega=true;
    }
  }
  // 3) Foto de reserva
  if(!erroEntrega&&restante(deadline)>5000){
    const candidatas=await comTimeout(fotos18Candidatas(opts.catWaifu,6,'foto18'),orcamento(deadline,25000),'buscar foto de reserva').catch(()=>[]);
    for(const foto of candidatas||[]){
      const img=await baixarFoto18(foto.url);
      if(!img) continue;
      const legenda=CAB18+'Não achei vídeo de "'+nomeBusca+'" agora 😅\nSegue uma foto +18 de reserva pra não ficar de mãos vazias 📸\n🔗 Buscar "'+nomeBusca+'": '+linkBusca;
      if(await entregarPV(sock,msg,d,{image:img,caption:legenda})){ registrarHistorico18('foto18',foto.url); return 'foto'; }
      erroEntrega=true; break;
    }
  }
  if(erroEntrega) return 'falha-pv'; // grupo ja foi avisado pelo entregarPV
  await sock.sendMessage(msg.key.remoteJid,{text:CAB18+'As APIs +18 estão fora do ar agora 😅\nMas você pode buscar "'+nomeBusca+'" aqui: '+linkBusca+'\nTenta o comando de novo daqui a pouco!'}, {quoted:msg});
  return 'texto';
}
// Mapa das interacoes picantes: cada comando busca o GIF CERTO da
//quela acao, com termos especificos, filtro de titulo e reserva
// de foto so da mesma categoria — nada de GIF de sexo no $chupar.
// (A reserva antiga sorteava de todas as categorias e embaralhava.)
const MAPA_GIF18={
  sexo:    { termos:['couple sex','missionary sex','passionate sex'], filtro:['sex','missionary','couple','fuck'], waifu:'waifu', nekos:'lewd' },
  foder:   { termos:['hardcore fucking','doggy style sex','rough sex'], filtro:['fuck','doggy','sex'], waifu:'waifu', nekos:'lewd' },
  chupar:  { termos:['blowjob','deepthroat','sucking dick'], filtro:['blowjob','deepthroat','suck'], waifu:'blowjob', nekos:'blowjob' },
  oral:    { termos:['oral sex','pussy eating','cunnilingus','blowjob'], filtro:['oral','blowjob','cunnilingus','eating','suck'], waifu:'blowjob', nekos:'blowjob' },
  anal:    { termos:['anal sex','anal fuck','ass fucking'], filtro:['anal'], waifu:'waifu', nekos:'anal' },
  cavalgar:{ termos:['cowgirl riding','riding dick','girl on top'], filtro:['cowgirl','riding','on top'], waifu:'waifu', nekos:'lewd' },
  gozar:   { termos:['cumshot','orgasm','creampie cum'], filtro:['cum','orgasm','creampie'], waifu:'waifu', nekos:'cum' },
  dominar: { termos:['femdom domination','bdsm domination','dominant woman'], filtro:['domin','femdom','bdsm'], waifu:'waifu', nekos:'lewd' },
  amarrar: { termos:['bondage tied','shibari bondage','tied up bondage'], filtro:['bondage','tied','shibari'], waifu:'trap', nekos:'lewd' },
  surra:   { termos:['spanking ass','spanked','paddle spanking'], filtro:['spank','paddle'], waifu:'neko', nekos:'spank' },
  lamber:  { termos:['pussy licking','licking pussy','oral licking'], filtro:['lick'], waifu:'blowjob', nekos:'blowjob' },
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
// Foto de reserva SO da categoria do comando (waifu/nekos da
// mesma acao + poster do RedGifs dos mesmos termos).
async function fotoReservaGif18(mapa,chaveHistorico){
  const candidatas=[];
  const fontes=[];
  if(mapa.waifu) fontes.push({fonte:'waifu/'+mapa.waifu,buscar:()=>waifuNsfw(mapa.waifu)});
  if(mapa.nekos) fontes.push({fonte:'nekos/'+mapa.nekos,buscar:()=>nekosCategoria(mapa.nekos)});
  for(const fonte of embaralhar(fontes)){
    try{
      const url=await fonte.buscar();
      if(url&&!jaEnviado18(chaveHistorico,url)) candidatas.push({url,fonte:fonte.fonte});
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
  const termo=mapa.termos[0];
  const d=await destinoPV(sock,msg);
  const cab='🔞 *+18 — so para maiores de 18 anos, com consentimento.*\n\n';
  // Mencao so renderiza o nome no chat onde a pessoa esta (grupo).
  const mencoes=(mentions&&mentions.length&&d.pv===msg.key.remoteJid)?{mentions}:{};
  const deadline=Date.now()+65000;
  let erroEntrega=false;
  try{
    // Busca so os termos especificos da acao e filtra pelo titulo:
    // resultado de outra categoria nao entra na frente.
    const pool=[];
    for(const t of mapa.termos){
      try{ pool.push(...await comTimeout(redgifsSearch(t,40),orcamento(deadline,20000),'buscar gif')); }catch(e){}
      if(pool.length>=40||restante(deadline)<30000) break;
    }
    const doFiltro=pool.filter(g=>{
      const titulo=String(g.titulo||'').toLowerCase();
      return mapa.filtro.some(f=>titulo.includes(f));
    });
    const base=doFiltro.length?doFiltro:pool;
    // GIF bom e curto: prefere 5-30s, fora do historico, com sorteio.
    const lista=base.map(g=>{
      const dur=Number(g.duracao)||0;
      const notaDuracao=dur>=4&&dur<=35?2:dur>0&&dur<=60?1:0;
      const repetido=jaEnviado18('gif:'+chave,g.id||g.pagina)?-10:0;
      return {g,nota:repetido+notaDuracao+Math.random()*1.6};
    }).sort((a,b)=>b.nota-a.nota).map(x=>x.g);
    let tentativas=0;
    for(const g of lista){
      if(tentativas>=4||restante(deadline)<8000) break;
      const url=g.sd||g.gif;
      if(!url) continue;
      tentativas++;
      const bruto=await comTimeout(baixarVideo(url),orcamento(deadline,25000),'baixar gif').catch(()=>null);
      if(!bruto){ console.log('⚠️ +18: download do GIF falhou, tentando o proximo resultado.'); continue; }
      const leve=await comTimeout(comprimirGifMp4(bruto,orcamento(deadline,35000)),orcamento(deadline,40000),'comprimir gif').catch(()=>null);
      if(!leve){ console.log('⚠️ +18: GIF nao coube leve (<2MB) ou sem ffmpeg, tentando o proximo resultado.'); continue; }
      if(await entregarPV(sock,msg,d,{video:leve,mimetype:'video/mp4',gifPlayback:true,caption:cab+texto,...mencoes})){ registrarHistorico18('gif:'+chave,g.id||g.pagina); return 'gif'; }
      erroEntrega=true;
      break;
    }
  }catch(e){ console.log('⚠️ +18: GIF do RedGifs nao entregou ('+(e&&e.message||e)+'), tentando reserva.'); }
  if(!erroEntrega&&restante(deadline)>5000){
    const candidatas=await comTimeout(fotoReservaGif18(mapa,'gif:'+chave),orcamento(deadline,25000),'buscar foto de reserva').catch(()=>[]);
    for(const foto of candidatas||[]){
      const img=await baixarFoto18(foto.url);
      if(!img) continue;
      if(await entregarPV(sock,msg,d,{image:img,caption:cab+texto,...mencoes})){ registrarHistorico18('gif:'+chave,foto.url); return 'foto'; }
      erroEntrega=true; break;
    }
  }
  if(erroEntrega){
    // entregarPV ja avisou o grupo; manda o roleplay aqui mesmo.
    await sock.sendMessage(msg.key.remoteJid,{text:cab+texto,...(mentions&&mentions.length?{mentions}:{})},{quoted:msg});
    return 'falha-pv';
  }
  await sock.sendMessage(msg.key.remoteJid,{text:cab+texto,...(mentions&&mentions.length?{mentions}:{})},{quoted:msg});
  return 'texto';
}
module.exports={waifuNsfw,nekosLewd,nekosCategoria,foto18Reserva,fotos18Candidatas,baixarFoto18,redgifsSearch,epornerBuscar,destinoPV,responderPV,entregarPV,avisarFalhaPV,modoMidia18,setModoMidia18,baixarVideo,redgifsVideoValido,enviarGif18,enviarVideo18,registrarHistorico18,jaEnviado18,ordenarCandidatosVideo,embaralhar,hashCurto,TERMOS_FOTO_18,MAPA_GIF18};
