// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'kelvin',aliases:[],description:'Converte Celsius, Fahrenheit e Kelvin',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const bruto=(args[0]||'').toLowerCase().replace('°','');
  const m=bruto.match(/^(-?\d+(?:[.,]\d+)?)(c|f|k)?$/);
  if(!m){ await responder(sock,jid,msg,'🌡️ *KELVIN / TEMPERATURA*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $kelvin 25 — 25°C pra Kelvin e Fahrenheit\n• $kelvin 300k — 300K pra °C\n• $kelvin 77f — 77°F pra °C\n\n🧊 Zero absoluto: 0K = -273,15°C'); return; }
  const v=num(m[1]); const un=m[2]||'c';
  const c=un==='c'?v:un==='k'?v-273.15:(v-32)*5/9;
  if(c<-273.15){ await responder(sock,jid,msg,'🥶 Abaixo do zero absoluto (-273,15°C) não existe temperatura!'); return; }
  const sensacao=c<0?'congelando 🧊':c<15?'frio 🧥':c<25?'agradável 😌':c<35?'quente ☀️':'forno! 🔥';
  await responder(sock,jid,msg,'🌡️ *TEMPERATURA*\n━━━━━━━━━━━━━━━\n🇧🇷 Celsius: *'+fmt(c)+' °C*\n🇺🇸 Fahrenheit: *'+fmt(c*9/5+32)+' °F*\n🔬 Kelvin: *'+fmt(c+273.15)+' K*\n\nSensação: '+sensacao); } };
