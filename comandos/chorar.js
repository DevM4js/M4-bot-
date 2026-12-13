// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
module.exports={name:'chorar',aliases:['choro'],description:'Interacao chorar (GIF)',
 async run(sock,msg,args){ const alvoInfo=await resolverAlvo(sock,msg,args,''); const alvo=alvoInfo.texto; const texto=alvo?`😭 ${msg.pushName||'Voce'} chorou por causa de ${alvo}...`:`😭 ${msg.pushName||'Voce'} comecou a chorar... alguem da um abraco!`; const ok=await enviarGifSfw(sock,msg,'cry',texto,alvoInfo.mentions); if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg}); } };
