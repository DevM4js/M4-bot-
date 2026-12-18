// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"textofogo",aliases:["fogo"],description:"Texto pegando fogo",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const USO=`🔥 *TEXTO FOGO*
━━━━━━━━━━━━━━━
📌 Exemplo:
$textofogo Sextou!`;

 const texto=args.join(' ').trim();
 if(!texto){ await responder(sock,jid,msg,USO); return; }

 const t=texto.toUpperCase().split('').join(' ');
 await responder(sock,jid,msg,'🔥🔥🔥🔥🔥🔥🔥🔥🔥\n🔥 *'+t+'* 🔥\n🔥🔥🔥🔥🔥🔥🔥🔥🔥');

 } };
