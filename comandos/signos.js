// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'signos',aliases:['zodiaco'],description:'Lista os signos do zodiaco',
 async run(sock,msg){ await responder(sock,msg.key.remoteJid,msg,`♈ *SIGNOS*\n\n♈ Aries (21/03 - 19/04)\n♉ Touro (20/04 - 20/05)\n♊ Gemeos (21/05 - 20/06)\n♋ Cancer (21/06 - 22/07)\n♌ Leao (23/07 - 22/08)\n♍ Virgem (23/08 - 22/09)\n♎ Libra (23/09 - 22/10)\n♏ Escorpiao (23/10 - 21/11)\n♐ Sagitario (22/11 - 21/12)\n♑ Capricornio (22/12 - 19/01)\n♒ Aquario (20/01 - 18/02)\n♓ Peixes (19/02 - 20/03)\n\nVeja seu horoscopo com: $horoscopo <signo>`); } };
