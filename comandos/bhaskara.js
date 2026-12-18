// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'bhaskara',aliases:[],description:'Resolve equação do 2º grau completa',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const a=num(args[0]),b=num(args[1]),c=num(args[2]);
  if([a,b,c].some(isNaN)||a===0){ await responder(sock,jid,msg,'📐 *BHASKARA*\n━━━━━━━━━━━━━━━\nResolve ax² + bx + c = 0\n\n📌 Exemplo:\n$bhaskara 1 -5 6\n(para x² - 5x + 6 = 0)'); return; }
  const delta=b*b-4*a*c; const xv=-b/(2*a); const yv=-delta/(4*a);
  let raizes;
  if(delta>0){ const r1=(-b+Math.sqrt(delta))/(2*a), r2=(-b-Math.sqrt(delta))/(2*a);
   raizes='✅ Duas raízes reais:\n🎯 x₁ = *'+fmt(r1,4)+'*\n🎯 x₂ = *'+fmt(r2,4)+'*'; }
  else if(delta===0){ raizes='✅ Raiz dupla:\n🎯 x = *'+fmt(xv,4)+'*'; }
  else{ const re=-b/(2*a), im=Math.sqrt(-delta)/(2*Math.abs(a));
   raizes='🌀 Sem raízes reais (Δ negativo)\nRaízes complexas: '+fmt(re,3)+' ± '+fmt(im,3)+'i'; }
  await responder(sock,jid,msg,'📐 *BHASKARA*\n━━━━━━━━━━━━━━━\nEquação: '+a+'x² '+(b>=0?'+ ':'- ')+Math.abs(b)+'x '+(c>=0?'+ ':'- ')+Math.abs(c)+' = 0\n\nΔ = b² - 4ac = *'+fmt(delta,2)+'*\n'+raizes+'\n\n📍 Vértice da parábola: ('+fmt(xv,3)+', '+fmt(yv,3)+') '+(a>0?'⬆️ boca pra cima':'⬇️ boca pra baixo')); } };
