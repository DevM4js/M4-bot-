// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"inss",aliases:["insscalculo"],description:"Calcula a contribuição do INSS (tabela progressiva)",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const sal=num(args[0]);
 if(isNaN(sal)||sal<=0){ await responder(sock,jid,msg,`🏛️ *CALCULADORA DE INSS*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$inss 3000\n\nCalculo pela tabela progressiva (cada faixa com sua alíquota), igual ao desconto do contracheque.`); return; }
 const faixas=[[1518,0.075],[2793.88,0.09],[4190.83,0.12],[8157.41,0.14]];
 let restante=sal, anterior=0, total=0, linhas=[];
 for(const [teto,aliq] of faixas){ if(restante<=0) break;
  const base=Math.min(sal,teto)-anterior; if(base<=0) break;
  const desc=base*aliq; total+=desc;
  linhas.push(`• ${brl(anterior)}–${brl(teto)}: ${fmt(aliq*100,1)}% sobre ${brl(base)} = ${brl(desc)}`);
  anterior=teto; restante=sal-teto; }
 const tetoAtingido=sal>8157.41;
 await responder(sock,jid,msg,`🏛️ *INSS SOBRE ${brl(sal)}*\n━━━━━━━━━━━━━━━\n${linhas.join('\n')}\n\n🧾 *Desconto total: ${brl(total)}* (${fmt(total/sal*100,2)}% efetivo)\n💵 Salário após INSS: ${brl(sal-total)}${tetoAtingido?'\n📌 Acima do teto ('+brl(8157.41)+') o desconto para de crescer.':''}\n\n💡 Tabela de referência 2025 — os valores das faixas são reajustados todo ano.`);
 } };
