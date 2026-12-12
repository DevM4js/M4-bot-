// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const axios=require('axios');
const { foto18Reserva, destinoPV, responderPV, avisarFalhaPV }=require('../utils/nsfw');
const { makeSticker }=require('../utils/sticker');
const { travaVip18 } = require('../utils/grupo');
module.exports={name:'fig18',aliases:['sticker18'],description:'+18 Figurinha adulta',
 async run(sock,msg){ if (await travaVip18(sock, msg, 'fig18')) return; const d=await destinoPV(sock,msg);
  await responder(sock,msg.key.remoteJid,msg,vida.esperaFigurinha());
  const foto=await foto18Reserva();
  if(foto){
   try{ const r=await axios.get(foto.url,{responseType:'arraybuffer',timeout:20000});
    await makeSticker(sock,d.pv,Buffer.from(r.data),msg, d.grupo?false:msg);
    await responderPV(sock,msg,'🔞 *Figurinha +18 criada!* So para maiores de 18 anos.',d);
    if(d.grupo) await responder(sock,msg.key.remoteJid,msg,d.aviso); return;
   }catch(e){ console.log('❌ +18: falha na figurinha/PV: '+(e&&e.message||e)); if(d.grupo){ await avisarFalhaPV(sock,msg,d); return; } }
  }
  await responder(sock,msg.key.remoteJid,msg,'🔞 *+18*\n\n'+vida.erro('não consegui criar a figurinha agora')+'\nTenta de novo daqui a pouco!'); } };
