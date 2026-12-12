// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = { name:'ship', aliases:['shipp'], description:'Ship de casal',
 async run(sock,msg,args){ const a=args[0]||'Voce'; const b=args[1]||'Bot'; const n=Math.floor(Math.random()*101); await responder(sock,msg.key.remoteJid,msg,`💘 ${a} ❤️ ${b}\nCompatibilidade: *${n}%* ${n>80?'💍 Casal perfeito!':n>50?'😊 Da certo!':'😅 Melhor so amizade...'}`); } };
