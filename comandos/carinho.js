// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
module.exports={name:'carinho',aliases:['acariciar'],description:'Interacao carinho (GIF)',
 async run(sock,msg,args){ const alvo=args[0]||'o bot'; const texto=`🥰 Voce fez carinho em ${alvo}!`; const ok=await enviarGifSfw(sock,msg,'pat',texto); if(!ok) await responder(sock,msg.key.remoteJid,msg,texto); } };
