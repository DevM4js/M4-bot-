// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $s: foto, video ou GIF (direto ou respondendo) vira figurinha.
// Video/GIF vira figurinha animada de ate 10 segundos.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { makeSticker } = require('../utils/sticker');
const { baixarMidia } = require('../utils/midia');
module.exports = { name:'s', aliases:['fig','figurinha','sticker'], description:'Foto/video/GIF vira figurinha (video ate 10s, bio: quem gerou + M4 BOT)',
 async run(sock,msg){
  const jid=msg.key.remoteJid;
  const q=msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
  const direto=msg.message?.imageMessage?{imageMessage:msg.message.imageMessage}
    :msg.message?.videoMessage?{videoMessage:msg.message.videoMessage}:null;
  const citado=q?.imageMessage?{imageMessage:q.imageMessage}
    :q?.videoMessage?{videoMessage:q.videoMessage}:null;
  const media=direto||citado;
  if(!media){
    await responder(sock,jid,msg,'Manda uma foto, vídeo ou GIF pra eu transformar! 😄\n'+vida.SEP+'\nResponde a mídia com $s, ou manda ela com a legenda $s\nVídeo vira figurinha animada de até 10 segundos 🎬');
    return;
  }
  // Avisa ANTES do trabalho pesado (download + conversao): bot com vida.
  await responder(sock,jid,msg,vida.esperaFigurinha());
  try{
    const buf=await baixarMidia(sock,msg,media);
    if(!buf||!buf.length) throw new Error('midia vazia');
    await makeSticker(sock,jid,buf,msg);
  }catch(e){ await responder(sock,jid,msg,vida.erro('criar a figurinha. Tenta de novo com outra foto ou vídeo curtinho.')); }
 } };
