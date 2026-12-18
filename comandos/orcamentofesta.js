// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"orcamentofesta",aliases:["orcamento"],description:"Distribui o orçamento da festa por categoria",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const pessoas=num(args[0]); const total=num(args[1]);
 if(isNaN(pessoas)||pessoas<=0||isNaN(total)||total<=0){ await responder(sock,jid,msg,`💰 *ORÇAMENTO DE FESTA*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$orcamentofesta 50 3000\n(50 convidados, R$ 3.000 de orçamento)\n\nEu divido o valor por categoria e digo se tá folgado ou apertado.`); return; }
 const porPessoa=total/pessoas;
 const nivel=porPessoa>=150?'festa caprichada! 🥂':porPessoa>=80?'confortável 😊':porPessoa>=45?'dá pra fazer bem feito em casa 🏠':'bem enxuto — foco no essencial 🎈';
 const item=(emoji,nome,pct)=>`${emoji} ${nome}: *${brl(total*pct)}* (${Math.round(pct*100)}%)`;
 await responder(sock,jid,msg,`💰 *ORÇAMENTO DE FESTA*\n━━━━━━━━━━━━━━━\n👥 Convidados: ${fmt(pessoas,0)}\n💵 Total: *${brl(total)}* (${brl(porPessoa)}/pessoa — ${nivel})\n\n${item('🍽️','Comida e bebida',0.45)}\n${item('🏠','Espaço / estrutura',0.15)}\n${item('🎈','Decoração',0.12)}\n${item('🎂','Bolo e doces',0.10)}\n${item('🎵','Som / animação',0.08)}\n${item('📸','Foto e lembrancinhas',0.05)}\n${item('🆘','Reserva pra imprevisto',0.05)}\n\n💡 Regra de ouro: nunca gasta a reserva antes da festa. Imprevisto sempre aparece!`);
 } };
