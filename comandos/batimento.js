// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'batimento',aliases:[],description:'Zonas de frequência cardíaca por idade',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const idade=num(args[0]); const repouso=num(args[1]);
  if(isNaN(idade)||idade<5||idade>110){ await responder(sock,jid,msg,'❤️ *ZONAS CARDÍACAS*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$batimento 30\n(sua idade)\n\n💡 Com FC de repouso (mais preciso):\n$batimento 30 62'); return; }
  const fcmax=Math.round(208-0.7*idade);
  const base=isNaN(repouso)?0:repouso; const reserva=fcmax-base;
  const zona=(a,b)=>Math.round(base+reserva*a)+'-'+Math.round(base+reserva*b)+' bpm';
  await responder(sock,jid,msg,'❤️ *FREQUÊNCIA CARDÍACA* ('+idade+' anos)\n━━━━━━━━━━━━━━━\n🔺 FC máxima estimada: *'+fcmax+' bpm*'+(base?'\n😌 Repouso: '+base+' bpm (método Karvonen)':'')+'\n\n🟦 Zona 1 — leve/recuperação: '+zona(0.5,0.6)+'\n🟩 Zona 2 — queima de gordura: '+zona(0.6,0.7)+'\n🟨 Zona 3 — aeróbico: '+zona(0.7,0.8)+'\n🟧 Zona 4 — limiar: '+zona(0.8,0.9)+'\n🟥 Zona 5 — máximo: '+zona(0.9,1)+'\n\n⚠️ Estimativa. Dor no peito ou tontura = para e procura médico!'); } };
