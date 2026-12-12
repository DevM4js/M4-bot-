// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
module.exports={name:'cutucar',aliases:[],description:'Interacao cutucar alguem (GIF)',
 async run(sock,msg,args){ const alvo=args[0]||'o bot'; const texto=`👉 ${msg.pushName||'Voce'} cutucou ${alvo}! Ei, presta atencao! 😄`; const ok=await enviarGifSfw(sock,msg,'poke',texto); if(!ok) await responder(sock,msg.key.remoteJid,msg,texto); } };
