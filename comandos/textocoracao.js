// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"textocoracao",aliases:["coracao"],description:"Texto com corações",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const USO=`❤️ *TEXTO CORAÇÃO*
━━━━━━━━━━━━━━━
📌 Exemplo:
$textocoracao Te amo`;

 const texto=args.join(' ').trim();
 if(!texto){ await responder(sock,jid,msg,USO); return; }

 await responder(sock,jid,msg,'❤️❤️   ❤️❤️\n❤️❤️❤️❤️❤️❤️❤️\n❤️  *'+texto+'*  ❤️\n ❤️❤️❤️❤️❤️❤️\n   ❤️❤️❤️❤️\n     ❤️❤️\n      ❤️');

 } };
