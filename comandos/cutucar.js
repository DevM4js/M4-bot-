// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
module.exports={name:'cutucar',aliases:[],description:'Interacao cutucar alguem (GIF)',
 async run(sock,msg,args){ const alvoInfo=await resolverAlvo(sock,msg,args,'o bot'); const alvo=alvoInfo.texto; const texto=`👉 ${msg.pushName||'Voce'} cutucou ${alvo}! Ei, presta atencao! 😄`; const ok=await enviarGifSfw(sock,msg,'poke',texto,alvoInfo.mentions); if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg}); } };
