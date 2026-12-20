// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $s: foto, vídeo, GIF, documento de mídia ou figurinha (direto
// na legenda ou respondendo) vira figurinha 512x512 com bio.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { makeSticker } = require('../utils/sticker');
const { baixarMidia, midiaMarcadaInfo, MSG_VISUALIZACAO_UNICA } = require('../utils/midia');
module.exports = { name:'s', aliases:['fig','figurinha','sticker'], description:'Foto/video/GIF vira figurinha (video ate 10s, bio: quem gerou + M4 BOT)',
 async run(sock,msg){
  const jid=msg.key.remoteJid;
  const achada=midiaMarcadaInfo(msg.message,['imageMessage','videoMessage','stickerMessage','documentMessage'],msg);
  if(achada&&achada.visualizacaoUnica){ await responder(sock,jid,msg,MSG_VISUALIZACAO_UNICA); return; }
  if(!achada){
    await responder(sock,jid,msg,'Manda uma foto, vídeo ou GIF pra eu transformar! 😄\n'+vida.SEP+'\nResponde a mídia com $s, ou manda ela com a legenda $s\nVídeo vira figurinha animada de até 10 segundos 🎬');
    return;
  }
  await responder(sock,jid,msg,vida.esperaFigurinha());
  try{
    const buf=await baixarMidia(sock,msg,achada.container,{chaveMensagem:achada.chaveMensagem});
    const ok=await makeSticker(sock,jid,buf,msg);
    if(!ok) console.log('⚠️ $s: mídia baixou mas não converteu ('+buf.length+' bytes).');
  }catch(e){
    console.log('❌ $s: '+(e&&e.message||e));
    await responder(sock,jid,msg,vida.erro('baixar essa mídia pra fazer a figurinha. Manda a foto/vídeo de novo e responde com $s.'));
  }
 } };
