// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'contarpalavras',aliases:[],description:'Conta palavras, letras e tempo de leitura',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'📝 *CONTAR PALAVRAS*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$contarpalavras cole aqui o seu texto inteiro pra analisar'); return; }
  const palavras=t.split(/\s+/).filter(Boolean);
  const frases=(t.match(/[.!?…]+/g)||[]).length||1;
  const freq={}; palavras.forEach(p=>{ const k=p.toLowerCase().replace(/[^a-zà-ÿ0-9]/g,''); if(k.length>2) freq[k]=(freq[k]||0)+1; });
  const top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,3).map(e=>e[0]+' ('+e[1]+'x)').join(', ')||'—';
  await responder(sock,jid,msg,'📝 *ANÁLISE DO TEXTO*\n━━━━━━━━━━━━━━━\n🔤 Palavras: *'+palavras.length+'*\n✏️ Caracteres: '+t.length+' (sem espaços: '+t.replace(/\s/g,'').length+')\n💬 Frases: '+frases+'\n📏 Média: '+(palavras.length/frases).toFixed(1).replace('.',',')+' palavras/frase\n⏱️ Leitura: ~'+Math.max(1,Math.round(palavras.length/200*60))+'s • Fala: ~'+Math.max(1,Math.round(palavras.length/130*60))+'s\n🏆 Mais repetidas: '+top); } };
