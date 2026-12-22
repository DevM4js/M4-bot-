// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// GIF das interacoes normais, gratis e sem chave. Ordem das
// fontes (v2.19.7, apos diagnostico real no celular 2026-12-22:
// waifu.pics com DNS bloqueado pela operadora):
// 1) nekos.best — principal, categoria EXATA da acao (hug, kiss,
//    pat, slap...), conferida ao vivo 2026-12-22. Exige UA do
//    bot (UA de navegador = 403), inclusive no download do GIF.
// 2) nekos.life — reserva, so categorias vivas (hug, kiss, smug,
//    slap, pat, cuddle, tickle, feed; resto devolve 500).
// 3) waifu.pics — reserva TARDIA, timeout curto: onde o DNS
//    resolve ela ainda ajuda, mas nao gasta tempo na frente.
// Disjuntor (utils/rede.js): fonte que cai sai da fila e testa
// de volta sozinha; erro de DNS abre na hora.
// IMPORTANTE: o WhatsApp NAO toca arquivo .gif como mensagem de
// video (fica so carregando). O GIF e baixado e convertido para
// MP4 com ffmpeg e enviado com gifPlayback (loop). Imagem
// estatica vai como imagem (buffer baixado com o UA certo).
// Se tudo falhar, devolve false e quem chamou manda so o texto.
const axios=require('axios');
const apis=require('./apis');
const rede=require('./rede');
const {comprimirGifMp4}=require('./video');
// Converte um buffer GIF em buffer MP4 leve em loop (largura
// ~480px, poucos segundos, <2MB). Devolve o MP4 ou null.
async function gifParaMp4(gifBuf){
  return comprimirGifMp4(gifBuf,30000);
}
const GRUPO_GIF=['nekosbest','nekos','waifu'];
function fonteFora(nome){ return !rede.podeUsar(nome,GRUPO_GIF); }
function fonteFalhou(nome,erro){
  rede.falhou(nome,erro);
  // DNS bloqueado nao volta em segundos: abre o disjuntor ja,
  // pra proxima interacao nem tentar a fonte morta.
  if(rede.classificarErro(erro).tipo==='dns'){ rede.falhou(nome,erro); rede.falhou(nome,erro); }
}
// nekos.best: categorias conferidas ao vivo 2026-12-22 (200).
// kill/cringe/bully/glomp/awoo nao existem la (404): caem pra
// acao vizinha mais proxima, igual a reserva antiga fazia.
const MAPA_NEKOSBEST={hug:'hug',kiss:'kiss',happy:'happy',dance:'dance',yeet:'yeet',wave:'wave',smug:'smug',smile:'smile',slap:'slap',pat:'pat',bonk:'bonk',wink:'wink',poke:'poke',kick:'kick',highfive:'highfive',cry:'cry',blush:'blush',bite:'bite',cuddle:'cuddle',tickle:'tickle',feed:'feed',nom:'nom',handhold:'handhold',kill:'bonk',bully:'slap',cringe:'blush',glomp:'hug',awoo:'happy'};
async function buscarNekosBest(categoria){
  const cat=MAPA_NEKOSBEST[categoria];
  if(!cat||fonteFora('nekosbest')) return null;
  try{
    const r=await axios.get(apis.get('nekosbest')+'/api/v2/'+cat,{timeout:8000,headers:{'User-Agent':rede.UA_APP}});
    const url=r.data&&r.data.results&&r.data.results[0]&&r.data.results[0].url;
    if(!url) throw new Error('nekos.best sem url');
    rede.ok('nekosbest');
    return url;
  }catch(e){ fonteFalhou('nekosbest',e); return null; }
}
// nekos.life: so categorias vivas (conferido 2026-12-22).
const RESERVA_NEKOS={hug:'hug',kiss:'kiss',pat:'pat',slap:'slap',poke:'slap',cuddle:'cuddle',tickle:'tickle',feed:'feed',nom:'feed',bite:'pat',bonk:'slap',kick:'slap',bully:'slap',wave:'pat',smile:'pat',happy:'pat',wink:'pat',dance:'pat',cry:'pat',blush:'pat',smug:'smug',kill:'slap',glomp:'hug',handhold:'cuddle',highfive:'pat',yeet:'slap',cringe:'pat',awoo:'pat'};
async function buscarNekosLife(categoria){
  const cat=RESERVA_NEKOS[categoria];
  if(!cat||fonteFora('nekos')) return null;
  try{
    const r=await axios.get(apis.get('nekos')+'/api/v2/img/'+cat,{timeout:8000});
    if(!r.data||!r.data.url) throw new Error('nekos.life sem url');
    rede.ok('nekos');
    return r.data.url;
  }catch(e){ fonteFalhou('nekos',e); return null; }
}
// waifu.pics por ultimo e com timeout curto (DNS da operadora).
async function buscarWaifu(categoria){
  if(fonteFora('waifu')) return null;
  try{
    const r=await axios.get(apis.get('waifu')+'/sfw/'+categoria,{timeout:4000});
    if(!r.data||!r.data.url) throw new Error('waifu sem url');
    rede.ok('waifu');
    return r.data.url;
  }catch(e){ fonteFalhou('waifu',e); return null; }
}
const FONTES_GIF=[buscarNekosBest,buscarNekosLife,buscarWaifu];
async function buscarUrlGif(categoria){
  for(const fonte of FONTES_GIF){
    const url=await fonte(categoria);
    if(url) return url;
  }
  return null;
}
async function baixarMidiaGif(url){
  const r=await axios.get(url,{responseType:'arraybuffer',timeout:20000,maxContentLength:15*1024*1024,maxBodyLength:15*1024*1024,headers:rede.headersParaUrl(url)});
  return Buffer.from(r.data);
}
async function enviarGifSfw(sock,msg,categoria,caption,mentions){
  const mencoes=(mentions&&mentions.length)?{mentions}:{};
  // Tenta fonte a fonte na ordem nova: so paga a reserva se a
  // principal falhar na busca, no download ou na conversao.
  for(const fonte of FONTES_GIF){
    const url=await fonte(categoria);
    if(!url) continue;
    try{
      const buf=await baixarMidiaGif(url);
      const ehGif=buf.toString('ascii',0,4)==='GIF8';
      if(ehGif){
        const mp4=await gifParaMp4(buf);
        if(mp4){
          await sock.sendMessage(msg.key.remoteJid,{video:mp4,mimetype:'video/mp4',gifPlayback:true,caption,...mencoes},{quoted:msg});
          return true;
        }
        continue; // nao converteu: proxima fonte, nunca .gif cru
      }
      await sock.sendMessage(msg.key.remoteJid,{image:buf,caption,...mencoes},{quoted:msg});
      return true;
    }catch(e){ /* tenta a proxima fonte */ }
  }
  return false;
}
module.exports={enviarGifSfw,gifParaMp4,buscarUrlGif,buscarNekosBest};
