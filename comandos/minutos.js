// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'minutos',aliases:[],description:'Converte minutos em horas, dias e segundos',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const bruto=(args[0]||'').toLowerCase();
  let min=NaN; const hm=bruto.match(/^(\d+)h(\d+)?$/);
  if(hm) min=(+hm[1])*60+(+hm[2]||0); else min=num(bruto.replace(/min$/,''));
  if(isNaN(min)||min<0){ await responder(sock,jid,msg,'⏱️ *MINUTOS*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $minutos 150 — quanto é 150 min\n• $minutos 2h30 — quantos minutos tem'); return; }
  const h=Math.floor(min/60), resto=Math.round(min%60);
  await responder(sock,jid,msg,'⏱️ *'+fmt(min,min%1?1:0)+' MINUTOS*\n━━━━━━━━━━━━━━━\n🕐 Horas: *'+h+'h'+(resto?String(resto).padStart(2,'0'):'')+'* ('+fmt(min/60)+' h)\n📅 Dias: '+fmt(min/1440,4)+'\n⏲️ Segundos: '+fmt(min*60,0)+'\n🎬 Equivale a ~'+fmt(min/120,1)+' filmes de 2h'); } };
