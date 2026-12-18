// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'dividirconta',aliases:[],description:'Racha a conta entre a galera (com gorjeta)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const total=num(args[0]), pessoas=parseInt(args[1]), gorj=num(args[2]);
  if(isNaN(total)||isNaN(pessoas)||total<=0||pessoas<1){ await responder(sock,jid,msg,'🍕 *DIVIDIR A CONTA*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$dividirconta 180 4\n(R$180 pra 4 pessoas)\n\n💡 Com gorjeta de 10%:\n$dividirconta 180 4 10'); return; }
  const taxa=isNaN(gorj)?0:gorj; const comTaxa=total*(1+taxa/100);
  await responder(sock,jid,msg,'🍕 *CONTA DIVIDIDA*\n━━━━━━━━━━━━━━━\n🧾 Conta: R$ '+fmt(total)+(taxa?'\n🙏 Gorjeta ('+fmt(taxa,0)+'%): R$ '+fmt(total*taxa/100)+'\n💰 Total: R$ '+fmt(comTaxa):'')+'\n👥 Pessoas: '+pessoas+'\n\n🎯 *Cada um paga: R$ '+fmt(comTaxa/pessoas)+'*'); } };
