// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'fibonacci',aliases:[],description:'Sequência de Fibonacci até o termo N',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; let n=parseInt(args[0]);
  if(isNaN(n)||n<1){ await responder(sock,jid,msg,'🐚 *FIBONACCI*\n━━━━━━━━━━━━━━━\nA sequência da natureza: cada número é a soma dos dois anteriores.\n\n📌 Exemplo:\n$fibonacci 15'); return; }
  n=Math.min(n,90); const seq=[0n,1n];
  for(let i=2;i<n;i++) seq.push(seq[i-1]+seq[i-2]);
  const lista=seq.slice(0,n).map(x=>x.toString()).join(', ');
  const razao=n>2?(Number(seq[n-1])/Number(seq[n-2])).toFixed(6):'—';
  await responder(sock,jid,msg,'🐚 *FIBONACCI* ('+n+' termos)\n━━━━━━━━━━━━━━━\n'+lista+'\n\n🎯 Termo '+n+': *'+seq[n-1].toString()+'*\n✨ Razão entre os últimos: '+razao+'\n(aproxima a proporção áurea φ = 1,618034)'); } };
