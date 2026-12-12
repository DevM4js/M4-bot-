// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
module.exports={name:'sorrir',aliases:['sorriso'],description:'Interacao sorrir (GIF)',
 async run(sock,msg,args){ const alvo=args[0]||''; const texto=alvo?`😊 ${msg.pushName||'Voce'} sorriu para ${alvo}! Que sorriso lindo!`:`😊 ${msg.pushName||'Voce'} deu um sorrisao!`; const ok=await enviarGifSfw(sock,msg,'smile',texto); if(!ok) await responder(sock,msg.key.remoteJid,msg,texto); } };
