// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"textocaixa",aliases:["caixatexto"],description:"Texto em caixa alta destacada",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const USO=`📦 *TEXTO EM CAIXA*
━━━━━━━━━━━━━━━
📌 Exemplo:
$textocaixa reunião amanhã às 9h`;

 const texto=args.join(' ').trim();
 if(!texto){ await responder(sock,jid,msg,USO); return; }

 const t=texto.toUpperCase();
 const larg=Math.min(t.length,34);
 await responder(sock,jid,msg,'┏'+'━'.repeat(larg+4)+'┓\n┃  '+t.slice(0,34).padEnd(larg)+'  ┃\n┗'+'━'.repeat(larg+4)+'┛');

 } };
