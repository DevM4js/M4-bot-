// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"textoestrela",aliases:["estrela"],description:"Texto cercado de estrelas",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const USO=`⭐ *TEXTO ESTRELA*
━━━━━━━━━━━━━━━
📌 Exemplo:
$textoestrela Você conseguiu!`;

 const texto=args.join(' ').trim();
 if(!texto){ await responder(sock,jid,msg,USO); return; }

 await responder(sock,jid,msg,'✨⭐🌟⭐✨⭐🌟⭐✨\n⭐  *'+texto.toUpperCase()+'*  ⭐\n✨⭐🌟⭐✨⭐🌟⭐✨');

 } };
