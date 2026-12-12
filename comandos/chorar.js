// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
module.exports={name:'chorar',aliases:['choro'],description:'Interacao chorar (GIF)',
 async run(sock,msg,args){ const alvo=args[0]||''; const texto=alvo?`😭 ${msg.pushName||'Voce'} chorou por causa de ${alvo}...`:`😭 ${msg.pushName||'Voce'} comecou a chorar... alguem da um abraco!`; const ok=await enviarGifSfw(sock,msg,'cry',texto); if(!ok) await responder(sock,msg.key.remoteJid,msg,texto); } };
