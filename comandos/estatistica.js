// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'estatistica',aliases:[],description:'Média, mediana, moda, desvio padrão e mais',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const nums=args.join(' ').split(/[\s;]+/).map(num).filter(x=>!isNaN(x));
  if(nums.length<2){ await responder(sock,jid,msg,'📊 *ESTATÍSTICA*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$estatistica 7 8,5 9 6 10 8,5\n(notas, preços, qualquer lista)'); return; }
  const ord=[...nums].sort((a,b)=>a-b); const n=nums.length;
  const soma=nums.reduce((a,b)=>a+b,0); const media=soma/n;
  const mediana=n%2?ord[(n-1)/2]:(ord[n/2-1]+ord[n/2])/2;
  const freq={}; nums.forEach(x=>freq[x]=(freq[x]||0)+1);
  const maxF=Math.max(...Object.values(freq));
  const modas=Object.keys(freq).filter(k=>freq[k]===maxF);
  const variancia=nums.reduce((a,x)=>a+(x-media)**2,0)/n;
  await responder(sock,jid,msg,'📊 *ESTATÍSTICA* ('+n+' números)\n━━━━━━━━━━━━━━━\n➕ Soma: '+fmt(soma)+'\n📈 Média: *'+fmt(media,3)+'*\n🎯 Mediana: *'+fmt(mediana,3)+'*\n🏆 Moda: '+(maxF>1?modas.join(', ')+' ('+maxF+'x)':'não tem (todos únicos)')+'\n⬇️ Mínimo: '+fmt(ord[0])+' • ⬆️ Máximo: '+fmt(ord[n-1])+'\n↔️ Amplitude: '+fmt(ord[n-1]-ord[0])+'\n📐 Desvio padrão: '+fmt(Math.sqrt(variancia),3)); } };
