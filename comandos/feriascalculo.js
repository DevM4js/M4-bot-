// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"feriascalculo",aliases:["feriasvalor"],description:"Calcula o valor das férias + 1/3",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const sal=num(args[0]); const dias=num(args[1])||30;
 if(isNaN(sal)||sal<=0){ await responder(sock,jid,msg,`🏖️ *CÁLCULO DE FÉRIAS*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n$feriascalculo 3000       (30 dias)\n$feriascalculo 3000 20    (20 dias + vende 10 de abono)\n\nInclui o terço constitucional (1/3 a mais).`); return; }
 const d=Math.min(30,Math.max(1,Math.round(dias)));
 const base=sal*d/30; const terco=base/3; const abonoDias=30-d;
 const abono=abonoDias>0?sal*abonoDias/30*4/3:0;
 await responder(sock,jid,msg,`🏖️ *FÉRIAS — SALÁRIO DE ${brl(sal)}*\n━━━━━━━━━━━━━━━\n📅 Dias de descanso: ${d}\n💰 Salário dos dias: ${brl(base)}\n➕ Terço constitucional (1/3): ${brl(terco)}\n🧾 *Total das férias: ${brl(base+terco)}*${abono?`\n\n💵 Abono pecuniário (${abonoDias} dias vendidos + 1/3): +${brl(abono)}\n🏆 *Total geral: ${brl(base+terco+abono)}*`:''}\n\n💡 O pagamento cai até 2 dias antes de sair. Descontos de INSS/IR incidem sobre o valor (o abono é isento).`);
 } };
