// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"valetransporte",aliases:["vt"],description:"Calcula custo e desconto do vale-transporte",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const sal=num(args[0]); const passagem=num(args[1]); const dias=num(args[2])||22;
 if(isNaN(sal)||sal<=0||isNaN(passagem)||passagem<=0){ await responder(sock,jid,msg,`🚌 *VALE-TRANSPORTE*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$valetransporte 2500 5,00\n$valetransporte 2500 5,00 22   (dias úteis no mês)\n\nA empresa pode descontar no máximo 6% do salário; o resto é por conta dela.`); return; }
 const custo=passagem*2*dias; const desconto=Math.min(custo,sal*0.06);
 await responder(sock,jid,msg,`🚌 *VALE-TRANSPORTE*\n━━━━━━━━━━━━━━━\n🎫 Passagem: ${brl(passagem)} × 2 × ${fmt(dias,0)} dias\n💰 Custo total do mês: *${brl(custo)}*\n\n👤 Desconto no seu salário (máx. 6%): *${brl(desconto)}*\n🏢 Parte da empresa: *${brl(custo-desconto)}*${custo<=sal*0.06?'\n📌 Como o custo é menor que 6% do salário, desconta só o custo real.':''}\n\n💡 VT é pra trajeto casa↔trabalho. Usar pra outra coisa ou vender o vale pode dar justa causa!`);
 } };
