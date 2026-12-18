// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"textoquadro",aliases:["quadro"],description:"Coloca o texto numa moldura bonita",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const USO=`🖼️ *TEXTO EM MOLDURA*
━━━━━━━━━━━━━━━
📌 Exemplo:
$textoquadro Feliz aniversário, mãe!`;

 const texto=args.join(' ').trim();
 if(!texto){ await responder(sock,jid,msg,USO); return; }

 const linhas=[]; let atual='';
 for(const p of texto.split(/\s+/)){ if((atual+' '+p).trim().length>28){ linhas.push(atual.trim()); atual=p; } else atual+=' '+p; }
 if(atual.trim()) linhas.push(atual.trim());
 const larg=Math.max(...linhas.map(l=>l.length));
 const topo='╔'+'═'.repeat(larg+2)+'╗', base='╚'+'═'.repeat(larg+2)+'╝';
 const meio=linhas.map(l=>'║ '+l.padEnd(larg)+' ║').join('\n');
 await responder(sock,jid,msg,topo+'\n'+meio+'\n'+base);

 } };
