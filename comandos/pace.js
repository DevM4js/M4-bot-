// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'pace',aliases:[],description:'Pace de corrida e projeção de provas',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const dist=num(args[0]); const tempoStr=args[1]||'';
  const partes=tempoStr.split(':').map(Number);
  if(isNaN(dist)||dist<=0||partes.some(isNaN)||partes.length<2){ await responder(sock,jid,msg,'🏃 *PACE DE CORRIDA*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $pace 5 27:30 — 5 km em 27min30s\n• $pace 10 1:02:00 — 10 km em 1h02'); return; }
  const seg=partes.length===3?partes[0]*3600+partes[1]*60+partes[2]:partes[0]*60+partes[1];
  const paceSeg=seg/dist; const fmtT=s=>{ const h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=Math.round(s%60); return (h?h+'h':'')+String(m).padStart(h?2:1,'0')+':'+String(ss).padStart(2,'0'); };
  const proj=d=>fmtT(paceSeg*d);
  await responder(sock,jid,msg,'🏃 *SEU PACE*\n━━━━━━━━━━━━━━━\n📍 '+fmt(dist,1)+' km em '+tempoStr+'\n🎯 Pace: *'+fmtT(paceSeg)+' min/km*\n🚀 Velocidade: '+fmt(dist/(seg/3600),1)+' km/h\n\n🔮 Mantendo esse ritmo:\n• 5 km: '+proj(5)+'\n• 10 km: '+proj(10)+'\n• Meia maratona (21,1 km): '+proj(21.0975)+'\n• Maratona (42,2 km): '+proj(42.195)); } };
