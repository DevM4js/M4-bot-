// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'gay',aliases:[],description:'Qual a chance de ser gay? (brincadeira)',
 async run(sock,msg,args){ const alvo=args[0]||'Voce'; const n=Math.floor(Math.random()*101); const t=n>80?'🌈 GAY CONFIRMADO! Orgulho total!':n>50?'😊 Hmm... ta mais pra bi, hein?':n>20?'😂 So um pouquinho...':'😅 Nao, hein! Hetero raiz!'; await responder(sock,msg.key.remoteJid,msg,`🌈 ${alvo}\nChance de ser gay: *${n}%*\n${t}`); } };
