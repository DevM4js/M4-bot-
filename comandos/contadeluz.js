// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"contadeluz",aliases:["luzcalculo"],description:"Estima a conta de luz pelo consumo em kWh",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const kwh=num(args[0]); let tarifa=num(args[1]);
 if(isNaN(kwh)||kwh<=0){ await responder(sock,jid,msg,`💡 *CONTA DE LUZ*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n$contadeluz 250          (250 kWh no mês)\n$contadeluz 250 0,92     (com a tarifa da sua conta)\n\nO consumo em kWh tá no topo da fatura. A tarifa varia por estado/concessionária.`); return; }
 if(isNaN(tarifa)||tarifa<=0) tarifa=0.85;
 const energia=kwh*tarifa; const total=energia*1.25;
 const perfil=kwh<=100?'consumo baixo 🌱':kwh<=200?'consumo médio 🙂':kwh<=350?'consumo alto 😬':'consumo bem alto 🔥';
 await responder(sock,jid,msg,`💡 *CONTA DE LUZ ESTIMADA*\n━━━━━━━━━━━━━━━\n⚡ Consumo: ${fmt(kwh,0)} kWh (${perfil})\n🏷️ Tarifa usada: ${brl(tarifa)}/kWh\n🔌 Energia: ${brl(energia)}\n🧾 Com impostos + iluminação pública (~25%): *≈ ${brl(total)}*\n\n📊 *Referência de aparelhos (uso diário):*\n• Chuveiro 15 min: ~41 kWh/mês\n• Ar-condicionado 8h: ~180 kWh/mês\n• Geladeira: ~40–60 kWh/mês\n• TV 5h: ~15 kWh/mês\n\n💡 Bandeira vermelha adiciona taxa por kWh. Dicas: $economialuz`);
 } };
