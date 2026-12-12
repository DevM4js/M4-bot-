// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
module.exports={name:'dancar',aliases:['danca'],description:'Interacao dancar com alguem (GIF)',
 async run(sock,msg,args){ const alvo=args[0]||'o bot'; const texto=`💃 ${msg.pushName||'Voce'} dancou com ${alvo}! Que ritmo! 🎶`; const ok=await enviarGifSfw(sock,msg,'dance',texto); if(!ok) await responder(sock,msg.key.remoteJid,msg,texto); } };
