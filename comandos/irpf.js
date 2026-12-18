// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"irpf",aliases:["impostoderenda"],description:"Estima o Imposto de Renda mensal no salário",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const sal=num(args[0]); const dep=Math.max(0,Math.floor(num(args[1])||0));
 if(isNaN(sal)||sal<=0){ await responder(sock,jid,msg,`🦁 *IMPOSTO DE RENDA NO SALÁRIO*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n$irpf 5000\n$irpf 5000 2   (com 2 dependentes)\n\nDesconto o INSS e os dependentes antes de aplicar a tabela, igual à folha de pagamento.`); return; }
 const faixasInss=[[1518,0.075],[2793.88,0.09],[4190.83,0.12],[8157.41,0.14]];
 let inss=0, anterior=0;
 for(const [teto,aliq] of faixasInss){ const base=Math.min(sal,teto)-anterior; if(base<=0) break; inss+=base*aliq; anterior=teto; }
 const baseIR=Math.max(0,sal-inss-dep*189.59);
 const tabela=[[2428.80,0,0],[2826.65,0.075,182.16],[3751.05,0.15,394.16],[4664.68,0.225,675.49],[Infinity,0.275,908.73]];
 const [,aliq,ded]=tabela.find(f=>baseIR<=f[0]);
 const ir=Math.max(0,baseIR*aliq-ded);
 await responder(sock,jid,msg,`🦁 *IRPF SOBRE ${brl(sal)}*\n━━━━━━━━━━━━━━━\n🏛️ INSS: −${brl(inss)}\n👨‍👩‍👧 Dependentes: ${dep} (−${brl(dep*189.59)})\n📊 Base de cálculo: ${brl(baseIR)}\n🎯 Faixa: ${fmt(aliq*100,1)}%${ded?' (dedução '+brl(ded)+')':''}\n\n🧾 *IR retido no mês: ${brl(ir)}*\n💵 Líquido estimado: *${brl(sal-inss-ir)}*\n\n💡 Tabela mensal de referência 2025. Quem ganha até ~2 salários mínimos costuma ficar isento pelo desconto simplificado.`);
 } };
