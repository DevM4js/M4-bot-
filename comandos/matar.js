// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
module.exports={name:'matar',aliases:['kill'],description:'Matar em cena de anime, sem gore (GIF)',
 async run(sock,msg,args){ const alvo=args[0]||'o bot'; const texto=`⚔️ Cena de anime! Voce derrotou ${alvo} em batalha! Sem gore, so poder de anime ✨`; const ok=await enviarGifSfw(sock,msg,'kill',texto); if(!ok) await responder(sock,msg.key.remoteJid,msg,texto); } };
