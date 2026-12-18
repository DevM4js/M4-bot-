// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const { enviarVideo18 }=require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
module.exports={name:'boquete',aliases:['blowjob'],description:'+18 Video de boquete',
 async run(sock,msg){ if (await travaVip18(sock, msg, 'boquete')) return;
  await responder(sock,msg.key.remoteJid,msg,vida.espera('seu vídeo'));
  await enviarVideo18(sock,msg,{termo:'blowjob',termos:['blowjob','deepthroat','oral sex','sucking dick','pov blowjob','face fuck'],catWaifu:'blowjob',nomeBusca:'blowjob',
   tituloVideo:v=>'🔞 *+18 — so para maiores de 18 anos.*\n\n🔗 Ver: '+v.pagina}); } };
