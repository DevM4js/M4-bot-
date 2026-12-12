// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = { name:'top', aliases:['top5'], description:'Top 5 aleatorio',
 async run(sock,msg,args){ const tema=args.join(' ')||'mais engracado do grupo'; await responder(sock,msg.key.remoteJid,msg,`🏆 Top 5 ${tema}:\n1. Voce 😎\n2. O bot 🤖\n3. Quem leu 👀\n4. O admin 👑\n5. Todo mundo 🎉`); } };
