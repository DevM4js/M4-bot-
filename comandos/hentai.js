// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const { foto18Reserva, destinoPV, entregarPV }=require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
module.exports={name:'hentai',aliases:['hentai18'],description:'+18 Foto hentai aleatoria',
 async run(sock,msg){ if (await travaVip18(sock, msg, 'hentai')) return; const d=await destinoPV(sock,msg);
  await responder(sock,msg.key.remoteJid,msg,vida.espera('sua foto'));
  const foto=await foto18Reserva(Math.random()<0.5?'waifu':'trap');
  if(foto){
   if(await entregarPV(sock,msg,d,{image:{url:foto.url},caption:'🔞 *HENTAI +18 — so para maiores de 18 anos.*'})) return;
   return; // entregarPV ja avisou o grupo da falha
  }
  await responder(sock,msg.key.remoteJid,msg,'🔞 *+18*\n\n'+vida.erro('não consegui buscar o hentai agora')+'\nTenta de novo daqui a pouco!'); } };
