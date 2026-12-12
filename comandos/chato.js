// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'chato',aliases:[],description:'Qual a chance de ser chato? (brincadeira)',
 async run(sock,msg,args){ const alvo=args[0]||'Voce'; const n=Math.floor(Math.random()*101); const t=n>80?'🥱 CHATO DEMAIS! Ninguem aguenta!':n>50?'😅 Meio chato, as vezes...':n>20?'😂 So um pouquinho chato!':'😎 NADA CHATO! Todo mundo gosta de voce!'; await responder(sock,msg.key.remoteJid,msg,`🥱 ${alvo}\nChance de ser chato: *${n}%*\n${t}`); } };
