// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"textobalao",aliases:["balao"],description:"Texto em balão de fala",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const USO=`💬 *BALÃO DE FALA*
━━━━━━━━━━━━━━━
📌 Exemplo:
$textobalao Eu te avisei!`;

 const texto=args.join(' ').trim();
 if(!texto){ await responder(sock,jid,msg,USO); return; }

 const t=texto.length>60?texto.slice(0,57)+'...':texto;
 const larg=t.length;
 await responder(sock,jid,msg,'╭'+'─'.repeat(larg+2)+'╮\n│ '+t+' │\n╰'+'─'.repeat(larg+2)+'╯\n        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\\n                ||----w |\n                ||     ||');

 } };
