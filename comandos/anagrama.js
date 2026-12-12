// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const palavras=['GATO','CASA','LIVRO','MESA','FLOR','SOL','LUA','MAR','PAO','OVO','AZUL','ROSA','FOGO','AGUA','TERRA','VENTO','NOITE','DIA','REI','PAZ','AMOR','VIDA','BOLA','RUA','CEU','PEIXE','BANANA','ESCOLA'];
const ativo={};
function embaralhar(p){ const a=p.split(''); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } const e=a.join(''); return e===p?embaralhar(p):e; }
module.exports={name:'anagrama',aliases:['anagram'],description:'Desembaralhe a palavra',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const palpite=(args[0]||'').toUpperCase();
  if(ativo[jid]&&palpite){ const certa=ativo[jid]; delete ativo[jid];
   if(palpite===certa) await responder(sock,jid,msg,'✅ Acertou! A palavra era *'+certa+'*!');
   else await responder(sock,jid,msg,'❌ Errou! A palavra era *'+certa+'*. Manda $anagrama para outra.');
   return; }
  const p=palavras[Math.floor(Math.random()*palavras.length)]; ativo[jid]=p;
  await responder(sock,jid,msg,`🔤 *ANAGRAMA*\n\nDesembaralhe: *${embaralhar(p)}*\n\nResponda com: $anagrama <palavra>`); } };
