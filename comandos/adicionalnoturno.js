// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"adicionalnoturno",aliases:["noturno"],description:"Calcula o adicional noturno de 20%",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const sal=num(args[0]); const horas=num(args[1]);
 if(isNaN(sal)||sal<=0||isNaN(horas)||horas<=0){ await responder(sock,jid,msg,`🌙 *ADICIONAL NOTURNO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$adicionalnoturno 3000 40\n(salário de R$ 3.000, 40 horas noturnas no mês)\n\nVale pro trabalho entre 22h e 5h, com adicional mínimo de 20%.`); return; }
 const vh=sal/220; const adicional=vh*0.2*horas*8/7;
 await responder(sock,jid,msg,`🌙 *ADICIONAL NOTURNO — ${brl(sal)}*\n━━━━━━━━━━━━━━━\n💵 Hora normal: ${brl(vh)}\n🌙 Hora noturna vale +20%: ${brl(vh*1.2)}\n⏱️ Detalhe: a hora noturna é *reduzida* — 52min30s contam como 1h cheia (fator 8/7).\n\n🧾 ${fmt(horas,1)}h no relógio = ${fmt(horas*8/7,1)}h pagas\n💰 *Adicional do mês: ${brl(adicional)}*\n\n💡 Se a jornada começa antes das 22h e passa das 5h, o adicional continua valendo na prorrogação. Convenção coletiva pode pagar mais que 20%.`);
 } };
