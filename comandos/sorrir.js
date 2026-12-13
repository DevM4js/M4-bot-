// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
module.exports={name:'sorrir',aliases:['sorriso'],description:'Interacao sorrir (GIF)',
 async run(sock,msg,args){ const alvoInfo=await resolverAlvo(sock,msg,args,''); const alvo=alvoInfo.texto; const texto=alvo?`😊 ${msg.pushName||'Voce'} sorriu para ${alvo}! Que sorriso lindo!`:`😊 ${msg.pushName||'Voce'} deu um sorrisao!`; const ok=await enviarGifSfw(sock,msg,'smile',texto,alvoInfo.mentions); if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg}); } };
