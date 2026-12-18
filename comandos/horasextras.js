// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"horasextras",aliases:["extrahoras"],description:"Calcula horas extras de 50% e 100%",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const sal=num(args[0]); const horas=num(args[1]);
 if(isNaN(sal)||sal<=0||isNaN(horas)||horas<=0){ await responder(sock,jid,msg,`⏰ *HORAS EXTRAS*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$horasextras 3000 10\n(salário de R$ 3.000, 10 horas extras no mês)\n\nMostro o valor com adicional de 50% (dia útil) e 100% (domingo/feriado).`); return; }
 const vh=sal/220;
 await responder(sock,jid,msg,`⏰ *HORAS EXTRAS — ${brl(sal)}*\n━━━━━━━━━━━━━━━\n💵 Valor da hora normal: ${brl(vh)} (salário ÷ 220h)\n\n🗓️ *Dia útil (+50%):* ${brl(vh*1.5)}/hora\n➡️ ${fmt(horas,1)}h = *${brl(vh*1.5*horas)}*\n\n🎉 *Domingo/feriado (+100%):* ${brl(vh*2)}/hora\n➡️ ${fmt(horas,1)}h = *${brl(vh*2*horas)}*\n\n💡 Limite legal: até 2h extras por dia. Hora extra habitual também entra no cálculo de férias, 13º e FGTS.`);
 } };
