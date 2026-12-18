// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"contadeagua",aliases:["aguacalculo"],description:"Estima a conta de água pelo consumo em m³",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const m3=num(args[0]); let tarifa=num(args[1]);
 if(isNaN(m3)||m3<=0){ await responder(sock,jid,msg,`💧 *CONTA DE ÁGUA*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n$contadeagua 15          (15 m³ no mês)\n$contadeagua 15 6,50     (com a tarifa do m³ da sua conta)\n\n1 m³ = 1.000 litros. O consumo tá na fatura.`); return; }
 if(isNaN(tarifa)||tarifa<=0) tarifa=6.00;
 const agua=m3*tarifa; const esgoto=agua*0.8;
 await responder(sock,jid,msg,`💧 *CONTA DE ÁGUA ESTIMADA*\n━━━━━━━━━━━━━━━\n🚰 Consumo: ${fmt(m3,1)} m³ = ${fmt(m3*1000,0)} litros\n📅 Média: ${fmt(m3*1000/30,0)} litros/dia\n🏷️ Tarifa usada: ${brl(tarifa)}/m³\n\n💧 Água: ${brl(agua)}\n🕳️ Esgoto (~80% da água): ${brl(esgoto)}\n🧾 *Total estimado: ${brl(agua+esgoto)}*\n\n💡 A OMS recomenda ~110 litros/dia por pessoa. Família de 4 no ideal: ~13 m³/mês. Dicas: $economiaagua`);
 } };
