// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const { fotos18Candidatas, baixarFoto18, registrarHistorico18, destinoPV, entregarPV }=require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
module.exports={name:'foto18',aliases:['fotoadulta'],description:'+18 Foto adulta aleatoria',
 async run(sock,msg){ if (await travaVip18(sock, msg, 'foto18')) return; const d=await destinoPV(sock,msg);
  await responder(sock,msg.key.remoteJid,msg,vida.espera('sua foto'));
  const candidatas=await fotos18Candidatas(null,8,'foto18');
  for(const foto of candidatas){
   const img=await baixarFoto18(foto.url); if(!img) continue;
   if(await entregarPV(sock,msg,d,{image:img,caption:'🔞 *+18 — so para maiores de 18 anos.*'})){ registrarHistorico18('foto18',foto.url); return; }
   return;
  }
  await responder(sock,msg.key.remoteJid,msg,'🔞 *+18*\n\n'+vida.erro('não consegui buscar a foto agora')+'\nTenta de novo daqui a pouco!'); } };
