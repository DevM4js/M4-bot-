// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
module.exports={name:'dancar',aliases:['danca'],description:'Interacao dancar com alguem (GIF)',
 async run(sock,msg,args){ const alvoInfo=await resolverAlvo(sock,msg,args,'o bot'); const alvo=alvoInfo.texto; const texto=`💃 ${msg.pushName||'Voce'} dancou com ${alvo}! Que ritmo! 🎶`; const ok=await enviarGifSfw(sock,msg,'dance',texto,alvoInfo.mentions); if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg}); } };
