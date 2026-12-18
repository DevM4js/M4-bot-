// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'mach',aliases:[],description:'Velocidade do som (Mach) em km/h',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const bruto=(args[0]||'').toLowerCase();
  const emKmh=/kmh$|km\/h$/.test(bruto); const v=num(bruto.replace(/kmh$|km\/h$/,''));
  if(isNaN(v)||v<=0){ await responder(sock,jid,msg,'💨 *MACH — VELOCIDADE DO SOM*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $mach 2 — Mach 2 em km/h\n• $mach 900kmh — 900 km/h em Mach\n\n✈️ Avião de caça: Mach 2 • Foguete: Mach 23+'); return; }
  const kmh=emKmh?v:v*1225.044; const mach=kmh/1225.044;
  const classe=mach<0.8?'subsônico ✈️':mach<1.2?'transônico (perto da barreira do som!) 💥':mach<5?'supersônico 🚀':mach<10?'hipersônico 🔥':'hipersônico extremo ☄️';
  await responder(sock,jid,msg,'💨 *VELOCIDADE*\n━━━━━━━━━━━━━━━\n🔊 Mach: *'+fmt(mach,2)+'*\n🚀 km/h: *'+fmt(kmh,0)+'*\n🌍 m/s: '+fmt(kmh/3.6,0)+'\n🏁 Classe: '+classe+'\n\n🌐 Daria a volta na Terra (40.075 km) em '+fmt(40075/kmh,1)+' horas'); } };
