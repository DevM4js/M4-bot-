// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"fgts",aliases:["fgtscalculo"],description:"Calcula depósitos do FGTS e multa rescisória",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const sal=num(args[0]); const meses=num(args[1])||12;
 if(isNaN(sal)||sal<=0){ await responder(sock,jid,msg,`🏦 *CALCULADORA DE FGTS*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n$fgts 2500        (1 ano)\n$fgts 2500 36     (3 anos)\n\nA empresa deposita 8% do salário todo mês numa conta no seu nome.`); return; }
 const mensal=sal*0.08; const total=mensal*meses;
 await responder(sock,jid,msg,`🏦 *FGTS — SALÁRIO DE ${brl(sal)}*\n━━━━━━━━━━━━━━━\n📅 Depósito mensal (8%): *${brl(mensal)}*\n🗓️ Em ${fmt(meses,0)} meses: *${brl(total)}*\n📈 Com rendimento (~3% a.a. + TR): ≈ ${brl(total*Math.pow(1.03,meses/24))}\n\n🚪 *Se for demitido sem justa causa:*\n• Saca todo o saldo: ${brl(total)}\n• Multa de 40% paga pela empresa: +${brl(total*0.4)}\n• *Total na mão: ${brl(total*1.4)}*\n\n💡 Dá pra usar o FGTS pra comprar imóvel, amortizar financiamento e no saque-aniversário. Consulta o saldo no app FGTS (Caixa).`);
 } };
