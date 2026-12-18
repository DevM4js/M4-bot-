// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const { enviarVideo18 }=require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
module.exports={name:'videomiakhalifa',aliases:['miakhalifa','videomia'],description:'+18 Video da Mia Khalifa',
 async run(sock,msg){ if (await travaVip18(sock, msg, 'videomiakhalifa')) return;
  await responder(sock,msg.key.remoteJid,msg,vida.espera('seu vídeo'));
  await enviarVideo18(sock,msg,{termo:'mia khalifa',termos:['mia khalifa','mia khalifa sex','mia khalifa blowjob','mia khalifa nude'],catWaifu:'waifu',nomeBusca:'mia khalifa',
   tituloVideo:v=>'🔞 *+18 — so para maiores de 18 anos.*\n\n🎬 Mia Khalifa — '+v.titulo+'\n🔗 Ver: '+v.pagina}); } };
