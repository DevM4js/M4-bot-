// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const { enviarVideo18 }=require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
module.exports={name:'peito',aliases:['peitos','boobs'],description:'+18 Video de peito',
 async run(sock,msg){ if (await travaVip18(sock, msg, 'peito')) return;
  await responder(sock,msg.key.remoteJid,msg,vida.espera('seu vídeo'));
  await enviarVideo18(sock,msg,{termo:'boobs',termos:['boobs','big tits','tits','topless','nude boobs','bouncing boobs'],catWaifu:'neko',nomeBusca:'boobs',
   tituloVideo:v=>'🔞 *+18 — so para maiores de 18 anos.*\n\n🔗 Ver: '+v.pagina}); } };
