// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const axios=require('axios');
const apis=require('./apis');
const {normalizarVideoWhatsapp,comprimirGifMp4}=require('./video');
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
function restante(deadline){ return Math.max(0,deadline-Date.now()); }
function orcamento(deadline,cap){ return Math.min(cap,restante(deadline)); }
async function waifuNsfw(cat){
  const cats=['waifu','neko','trap','blowjob'];
  const c=cats.includes(cat)?cat:cats[Math.floor(Math.random()*cats.length)];
  const r=await axios.get(apis.get('waifu')+'/nsfw/'+c,{timeout:8000});
  if(!r.data||!r.data.url) throw new Error('waifu sem url');
  return r.data.url;
}
async function nekosLewd(){
  const r=await axios.get(apis.get('nekos')+'/api/v2/img/lewd',{timeout:8000});
  if(!r.data||!r.data.url) throw new Error('nekos sem url');
  return r.data.url;
}
// Foto +18 de reserva: tenta waifu.pics e, se falhar, nekos.life.
// Devolve {url, fonte} ou null se as duas APIs cairem.
async function foto18Reserva(catWaifu){
  try{ return {url:await waifuNsfw(catWaifu), fonte:'waifu'}; }catch(e){}
  try{ return {url:await nekosLewd(), fonte:'nekos'}; }catch(e){}
  return null;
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
      const r=await axios.get(apis.get('redgifs')+'/v2/gifs/search',{params:{query:query,order:'trending',count:count||5},headers:{Authorization:'Bearer '+rgToken},timeout:12000});
      return (r.data.gifs||[]).map(g=>({titulo:g.title||query, gif:(g.urls&&g.urls.hd)||(g.urls&&g.urls.sd)||g.url, hd:(g.urls&&g.urls.hd)||null, sd:(g.urls&&g.urls.sd)||null, pagina:'https://www.redgifs.com/watch/'+g.id, preview:(g.urls&&g.urls.poster)||null}));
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
    const r=await axios.get(url,{responseType:'arraybuffer',timeout:25000,maxContentLength:20*1024*1024,maxBodyLength:20*1024*1024,headers:{'User-Agent':'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36'}});
    const buf=Buffer.from(r.data);
    if(buf.length<10000) return null;
    if(buf.toString('ascii',4,8)!=='ftyp') return null;
    return buf;
  }catch(e){ return null; }
}
// Busca no RedGifs e baixa o primeiro video valido (tenta os resultados
// em ordem). Com {preferirSd:true} baixa a versao menor (SD) primeiro e
// so cai para a HD se a SD falhar. Devolve {buf, titulo, pagina} ou null.
async function redgifsVideoValido(query,count,opts){
  const lista=await redgifsSearch(query,count||5);
  const inicio=Date.now();
  let tentativas=0;
  for(const g of lista){
    const urls=(opts&&opts.preferirSd)?[g.sd,g.hd,g.gif]:[g.gif,g.sd];
    for(const url of urls){
      if(!url) continue;
      // Nao fica baixando pra sempre: no maximo 4 arquivos / 55s.
      if(tentativas>=4||Date.now()-inicio>55000) return null;
      tentativas++;
      const buf=await baixarVideo(url);
      if(buf) return {buf, titulo:g.titulo, pagina:g.pagina};
    }
  }
  return null;
}
// Busca no Eporner (API publica, sem chave) e devolve o primeiro
// resultado com thumb e link: {titulo, url, thumb, duracao} ou null.
// Nao baixa o MP4 (o CDN deles bloqueia); a entrega e a thumbnail
// como imagem + link para assistir.
async function epornerBuscar(termo){
  try{
    const r=await axios.get(apis.get('eporner')+'/api/v2/video/search/',{params:{query:termo,per_page:5,order:'most-popular',format:'json'},timeout:12000,headers:{'User-Agent':'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36'}});
    const videos=(r.data&&r.data.videos)||[];
    for(const v of videos){
      if(v&&v.url&&v.default_thumb){
        let duracao='';
        if(typeof v.length_min==='string'&&v.length_min.includes(':')) duracao=v.length_min;
        else if(v.length_min) duracao=v.length_min+' min';
        return {titulo:v.title||termo, url:v.url, thumb:v.default_thumb, duracao};
      }
    }
    return null;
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
  const deadline=Date.now()+90000; // teto total da cadeia: 90s
  let erroEntrega=false;
  // 1) RedGifs (busca + download + conversao, tudo com orcamento)
  try{
    const v=await comTimeout(redgifsVideoValido(termo,5,{preferirSd:true}),orcamento(deadline,45000),'buscar/baixar video');
    if(v){
      const legenda=opts.tituloVideo?opts.tituloVideo(v):(CAB18+'🎬 '+v.titulo+'\n🔗 Ver: '+v.pagina);
      let video=v.buf;
      if(restante(deadline)>8000){
        video=(await comTimeout(normalizarVideoWhatsapp(v.buf,orcamento(deadline,45000)),orcamento(deadline,50000),'converter video').catch(()=>null))||v.buf;
      }
      if(await entregarPV(sock,msg,d,{video,mimetype:'video/mp4',caption:legenda})) return 'video';
      erroEntrega=true; // destino/envio falhou: reservas no mesmo PV nao adiantam
    }
  }catch(e){ console.log('⚠️ +18: RedGifs nao entregou ('+(e&&e.message||e)+'), tentando reserva.'); }
  // 2) Eporner thumb + link
  if(!erroEntrega&&restante(deadline)>5000){
    const ep=await comTimeout(epornerBuscar(termo),orcamento(deadline,15000),'buscar reserva').catch(()=>null);
    if(ep){
      const legenda=CAB18+'🎬 '+ep.titulo+(ep.duracao?'\n⏱️ Duração: '+ep.duracao:'')+'\n▶️ Assiste aqui: '+ep.url;
      if(await entregarPV(sock,msg,d,{image:{url:ep.thumb},caption:legenda})) return 'eporner';
      erroEntrega=true;
    }
  }
  // 3) Foto de reserva
  if(!erroEntrega&&restante(deadline)>5000){
    const foto=await comTimeout(foto18Reserva(opts.catWaifu),orcamento(deadline,20000),'buscar foto de reserva').catch(()=>null);
    if(foto){
      const legenda=CAB18+'Não achei vídeo de "'+nomeBusca+'" agora 😅\nSegue uma foto +18 de reserva pra não ficar de mãos vazias 📸\n🔗 Buscar "'+nomeBusca+'": '+linkBusca;
      if(await entregarPV(sock,msg,d,{image:{url:foto.url},caption:legenda})) return 'foto';
      erroEntrega=true;
    }
  }
  if(erroEntrega) return 'falha-pv'; // grupo ja foi avisado pelo entregarPV
  await sock.sendMessage(msg.key.remoteJid,{text:CAB18+'As APIs +18 estão fora do ar agora 😅\nMas você pode buscar "'+nomeBusca+'" aqui: '+linkBusca+'\nTenta o comando de novo daqui a pouco!'}, {quoted:msg});
  return 'texto';
}
// GIF +18 das interacoes picantes: GIF DE VERDADE em loop
// (gifPlayback), leve (<2MB, ~480px, poucos segundos) e abrindo
// sozinho — nada de video pesado pra baixar. Baixa o SD de cada
// resultado do RedGifs, comprime/corta com ffmpeg e valida o
// tamanho; nao coube ou falhou, tenta o proximo resultado e
// depois a foto de reserva (waifu.pics -> nekos.life) e o texto.
// Nunca manda o arquivo grande original.
async function enviarGif18(sock,msg,termo,texto,catWaifu,mentions){
  const d=await destinoPV(sock,msg);
  const cab='🔞 *+18 — so para maiores de 18 anos, com consentimento.*\n\n';
  // Mencao so renderiza o nome no chat onde a pessoa esta (grupo).
  const mencoes=(mentions&&mentions.length&&d.pv===msg.key.remoteJid)?{mentions}:{};
  const deadline=Date.now()+65000;
  let erroEntrega=false;
  try{
    const lista=await comTimeout(redgifsSearch(termo,8),orcamento(deadline,20000),'buscar gif');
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
      if(await entregarPV(sock,msg,d,{video:leve,mimetype:'video/mp4',gifPlayback:true,caption:cab+texto,...mencoes})) return 'gif';
      erroEntrega=true;
      break;
    }
  }catch(e){ console.log('⚠️ +18: GIF do RedGifs nao entregou ('+(e&&e.message||e)+'), tentando reserva.'); }
  if(!erroEntrega&&restante(deadline)>5000){
    const foto=await comTimeout(foto18Reserva(catWaifu),orcamento(deadline,20000),'buscar foto de reserva').catch(()=>null);
    if(foto){
      if(await entregarPV(sock,msg,d,{image:{url:foto.url},caption:cab+texto,...mencoes})) return 'foto';
      erroEntrega=true;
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
module.exports={waifuNsfw,nekosLewd,foto18Reserva,redgifsSearch,epornerBuscar,destinoPV,responderPV,entregarPV,avisarFalhaPV,modoMidia18,setModoMidia18,baixarVideo,redgifsVideoValido,enviarGif18,enviarVideo18};
