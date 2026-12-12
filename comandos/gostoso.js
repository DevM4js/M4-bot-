// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'gostoso',aliases:[],description:'Qual a chance de ser gostoso? (brincadeira)',
 async run(sock,msg,args){ const alvo=args[0]||'Voce'; const n=Math.floor(Math.random()*101); const t=n>80?'🔥 GOSTOSO DEMAIS! Todo mundo quer!':n>50?'😏 Ta no caminho, hein?':n>20?'😂 Mais ou menos...': '😅 Eita... melhor investir no shape!'; await responder(sock,msg.key.remoteJid,msg,`🔥 ${alvo}\nChance de ser gostoso: *${n}%*\n${t}`); } };
