// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'feio',aliases:['horrivel'],description:'Qual a chance de ser feio? (brincadeira)',
 async run(sock,msg,args){ const alvo=args[0]||'Voce'; const n=Math.floor(Math.random()*101); const t=n>80?'🤣 FEIO DEMAIS! Nem espelho aguenta!':n>50?'😅 Meio feio, meio bonito... ta no meio termo!':n>20?'😂 So um pouquinho feio, ta safe!':'😎 BONITO DEMAIS! Modelo!'; await responder(sock,msg.key.remoteJid,msg,`🪞 ${alvo}\nChance de ser feio: *${n}%*\n${t}`); } };
