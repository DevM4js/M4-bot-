// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
module.exports={name:'beijo',aliases:['beijar'],description:'Interacao beijo (GIF)',
 async run(sock,msg,args){ const alvo=args[0]||'o bot'; const texto=`💋 Voce deu um beijo em ${alvo}!`; const ok=await enviarGifSfw(sock,msg,'kiss',texto); if(!ok) await responder(sock,msg.key.remoteJid,msg,texto); } };
