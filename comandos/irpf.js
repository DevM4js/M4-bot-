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
 const faixasInss=[[1621,0.075],[2902.84,0.09],[4354.27,0.12],[8475.55,0.14]];
 let inss=0, anterior=0;
 for(const [teto,aliq] of faixasInss){ const base=Math.min(sal,teto)-anterior; if(base<=0) break; inss+=base*aliq; anterior=teto; }
 const tabela=[[2428.80,0,0],[2826.65,0.075,182.16],[3751.05,0.15,394.16],[4664.68,0.225,675.49],[Infinity,0.275,908.73]];
 const irDe=base=>{ const [,a2,d2]=tabela.find(f=>base<=f[0]); return Math.max(0,base*a2-d2); };
 // Folha usa a base que da menos imposto: deducoes legais ou desconto simplificado (R$ 607,20)
 const baseLegal=Math.max(0,sal-inss-dep*189.59), baseSimpl=Math.max(0,sal-607.20);
 const baseIR=irDe(baseSimpl)<irDe(baseLegal)?baseSimpl:baseLegal;
 const [,aliq,ded]=tabela.find(f=>baseIR<=f[0]);
 let ir=irDe(baseIR);
 const reducao=sal<=5000?312.89:(sal<=7350?Math.max(0,978.62-0.133145*sal):0); // Lei 15.270/2025
 ir=Math.max(0,ir-reducao);
 await responder(sock,jid,msg,`🦁 *IRPF SOBRE ${brl(sal)}*\n━━━━━━━━━━━━━━━\n🏛️ INSS: −${brl(inss)}\n👨‍👩‍👧 Dependentes: ${dep} (−${brl(dep*189.59)})\n📊 Base de cálculo: ${brl(baseIR)}\n🎯 Faixa: ${fmt(aliq*100,1)}%${ded?' (dedução '+brl(ded)+')':''}\n\n🧾 *IR retido no mês: ${brl(ir)}*\n💵 Líquido estimado: *${brl(sal-inss-ir)}*\n\n💡 Tabela 2026 com a redução da Lei 15.270/2025: salário até R$ 5.000 fica isento e até R$ 7.350 paga menos.`);
 } };
