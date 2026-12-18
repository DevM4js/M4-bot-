// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const fat=n=>{ let r=1n; for(let i=2n;i<=BigInt(n);i++) r*=i; return r; };
module.exports={name:'combinacao',aliases:[],description:'Combinação e permutação (análise combinatória)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const n=parseInt(args[0]),p=parseInt(args[1]);
  if(isNaN(n)||isNaN(p)||p<0||p>n||n>1000){ await responder(sock,jid,msg,'🎲 *COMBINAÇÃO E PERMUTAÇÃO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$combinacao 60 6\n(quantas apostas da Mega-Sena existem?)'); return; }
  const C=fat(n)/(fat(p)*fat(n-p)); const P=fat(n)/fat(n-p);
  await responder(sock,jid,msg,'🎲 *C('+n+', '+p+')*\n━━━━━━━━━━━━━━━\n🔀 Combinação (ordem NÃO importa):\n*'+C.toLocaleString('pt-BR')+'*\n\n🔢 Permutação/arranjo (ordem importa):\n*'+P.toLocaleString('pt-BR')+'*\n\n💡 Ex.: escolher '+p+' de '+n+' sem importar a ordem = combinação.'); } };
