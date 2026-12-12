// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = { name:'gayometro', aliases:[], description:'Brincadeira gayometro',
 async run(sock,msg,args){ const alvo=args[0]||'Voce'; const n=Math.floor(Math.random()*101); await responder(sock,msg.key.remoteJid,msg,`🌈 Gayometro de ${alvo}: *${n}%* 😂\nE so brincadeira, ta?`); } };
