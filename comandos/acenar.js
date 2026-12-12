// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
module.exports={name:'acenar',aliases:['tchau'],description:'Interacao acenar (GIF)',
 async run(sock,msg,args){ const alvo=args[0]||''; const texto=alvo?`👋 ${msg.pushName||'Voce'} acenou para ${alvo}! Oi!`:`👋 ${msg.pushName||'Voce'} acenou! Oi, gente!`; const ok=await enviarGifSfw(sock,msg,'wave',texto); if(!ok) await responder(sock,msg.key.remoteJid,msg,texto); } };
