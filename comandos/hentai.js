// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const { fotos18Candidatas, baixarFoto18, registrarHistorico18, destinoPV, entregarPV }=require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
module.exports={name:'hentai',aliases:['hentai18'],description:'+18 Foto hentai aleatoria',
 async run(sock,msg){ if (await travaVip18(sock, msg, 'hentai')) return; const d=await destinoPV(sock,msg);
  await responder(sock,msg.key.remoteJid,msg,vida.espera('sua foto'));
  const candidatas=await fotos18Candidatas(Math.random()<0.5?'waifu':'trap',8,'foto18','hentai');
  for(const foto of candidatas){
   const img=await baixarFoto18(foto.url); if(!img) continue;
   if(await entregarPV(sock,msg,d,{image:img,caption:'🔞 *HENTAI +18 — so para maiores de 18 anos.*'})){ registrarHistorico18('foto18',foto.url); return; }
   return;
  }
  await responder(sock,msg.key.remoteJid,msg,'🔞 *+18*\n\n'+vida.erro('não consegui buscar o hentai agora')+'\nTenta de novo daqui a pouco!'); } };
