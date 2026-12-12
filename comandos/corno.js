// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'corno',aliases:['chifrudo'],description:'Qual a chance de ser corno? (brincadeira)',
 async run(sock,msg,args){ const alvo=args[0]||'Voce'; const n=Math.floor(Math.random()*101); const t=n>80?'🤣 CORNO CONFIRMADO! Ja pode comprar o chifre dourado!':n>50?'😅 Eita... melhor ficar de olho, hein?':n>20?'😂 Relaxa, por enquanto ta safe...':'😎 0% de chifre! Fiel demais!'; await responder(sock,msg.key.remoteJid,msg,`🤘 ${alvo}\nChance de ser corno: *${n}%*\n${t}`); } };
