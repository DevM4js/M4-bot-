// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"textomatrix",aliases:["matrix"],description:"Texto estilo Matrix (código verde)",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const USO=`🟢 *TEXTO MATRIX*
━━━━━━━━━━━━━━━
📌 Exemplo:
$textomatrix Acorde, Neo`;

 const texto=args.join(' ').trim();
 if(!texto){ await responder(sock,jid,msg,USO); return; }

 const bin=texto.split('').map(c=>c.charCodeAt(0).toString(2).padStart(8,'0')).join(' ');
 const chuva=Array.from({length:3},()=>Array.from({length:24},()=>'ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾇ'[Math.floor(Math.random()*30)]).join('')).join('\n');
 await responder(sock,jid,msg,'🟢 *MATRIX*\n━━━━━━━━━━━━━━━\n'+chuva+'\n\n💻 *'+texto+'*\n01001000 01100001 01100011 01101011\n`'+bin.slice(0,120)+(bin.length>120?'...':'')+'`\n\n🐇 Siga o coelho branco...');

 } };
