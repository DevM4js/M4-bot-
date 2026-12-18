// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"decimoterceiro",aliases:["13salario"],description:"Calcula o 13º salário proporcional",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const sal=num(args[0]); const meses=num(args[1])||12;
 if(isNaN(sal)||sal<=0){ await responder(sock,jid,msg,`🎄 *13º SALÁRIO*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n$decimoterceiro 3000       (ano todo)\n$decimoterceiro 3000 7     (trabalhou 7 meses no ano)\n\nMês com 15+ dias trabalhados conta como mês inteiro.`); return; }
 const m=Math.min(12,Math.max(1,Math.round(meses)));
 const bruto=sal*m/12;
 const faixas=[[1518,0.075],[2793.88,0.09],[4190.83,0.12],[8157.41,0.14]];
 let inss=0, anterior=0;
 for(const [teto,aliq] of faixas){ const base=Math.min(bruto,teto)-anterior; if(base<=0) break; inss+=base*aliq; anterior=teto; }
 await responder(sock,jid,msg,`🎄 *13º SALÁRIO — ${brl(sal)}*\n━━━━━━━━━━━━━━━\n🗓️ Meses no ano: ${m}/12\n💰 Valor bruto: *${brl(bruto)}*\n\n1️⃣ *1ª parcela* (até 30/nov, sem desconto): *${brl(bruto/2)}*\n2️⃣ *2ª parcela* (até 20/dez): ${brl(bruto/2)} − INSS ${brl(inss)} = *${brl(bruto/2-inss)}*\n\n💵 Total líquido estimado: *${brl(bruto-inss)}*\n💡 IR só incide se o 13º passar da faixa de isenção. Quem pede adiantamento nas férias recebe a 1ª parcela junto.`);
 } };
