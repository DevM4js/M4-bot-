// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'geradorequipe',aliases:[],description:'Sorteia times equilibrados de uma lista',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  let qtdTimes=2; let resto=args;
  if(/^\d+$/.test(args[0]||'')){ qtdTimes=Math.min(10,Math.max(2,parseInt(args[0]))); resto=args.slice(1); }
  const nomes=resto.join(' ').split(',').map(s=>s.trim()).filter(Boolean);
  if(nomes.length<qtdTimes){ await responder(sock,jid,msg,'⚽ *GERADOR DE EQUIPES*\n━━━━━━━━━━━━━━━\nSorteia times equilibrados pra pelada, jogo ou trabalho!\n\n📌 Exemplo (2 times):\n$geradorequipe Ana, Beto, Caio, Duda, Enzo, Fabi\n\n📌 Exemplo (3 times):\n$geradorequipe 3 Ana, Beto, Caio, Duda, Enzo, Fabi'); return; }
  const embaralhado=[...nomes].sort(()=>Math.random()-0.5);
  const times=Array.from({length:qtdTimes},()=>[]);
  embaralhado.forEach((n,i)=>times[i%qtdTimes].push(n));
  const cores=['🔴','🔵','🟢','🟡','🟣','🟠','⚪','⚫','🟤','🩷'];
  await responder(sock,jid,msg,'⚽ *TIMES SORTEADOS!*\n━━━━━━━━━━━━━━━\n'+times.map((t,i)=>cores[i]+' *Time '+(i+1)+'* ('+t.length+')\n'+t.map(n=>'• '+n).join('\n')).join('\n\n')+'\n\n🍀 Boa sorte, galera!'); } };
