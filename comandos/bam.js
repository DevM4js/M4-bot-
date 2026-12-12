// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'bam',aliases:['banfake'],description:'Banimento FAKE de brincadeira (ninguem sai do grupo)',
 async run(sock,msg,args){ const alvo=args[0]||'alguem';
  await responder(sock,msg.key.remoteJid,msg,`🔨 *BAN FAKE* 😂\n\n${alvo} foi banido do grupo... brincadeira! 😅\nNinguem foi removido de verdade. E so uma zoeira.`); } };
