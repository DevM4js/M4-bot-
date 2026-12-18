// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'gorjeta',aliases:[],description:'Calcula a gorjeta ideal',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const valor=num(args[0]); let pct=num(args[1]); const pessoas=parseInt(args[2])||1;
  if(isNaN(valor)||valor<=0){ await responder(sock,jid,msg,'🙏 *GORJETA*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $gorjeta 120 — mostra 10%, 15% e 20%\n• $gorjeta 120 15 — 15% de gorjeta\n• $gorjeta 120 15 3 — dividido pra 3'); return; }
  if(isNaN(pct)){ await responder(sock,jid,msg,'🙏 *GORJETA* sobre R$ '+fmt(valor)+'\n━━━━━━━━━━━━━━━\n😐 10% (padrão BR): R$ '+fmt(valor*0.10)+' → total R$ '+fmt(valor*1.10)+'\n😊 15% (bom serviço): R$ '+fmt(valor*0.15)+' → total R$ '+fmt(valor*1.15)+'\n🤩 20% (excelente!): R$ '+fmt(valor*0.20)+' → total R$ '+fmt(valor*1.20)); return; }
  const g=valor*pct/100;
  await responder(sock,jid,msg,'🙏 *GORJETA DE '+fmt(pct,0)+'%*\n━━━━━━━━━━━━━━━\n🧾 Conta: R$ '+fmt(valor)+'\n💸 Gorjeta: *R$ '+fmt(g)+'*\n💰 Total: *R$ '+fmt(valor+g)+'*'+(pessoas>1?'\n👥 Cada um ('+pessoas+'): R$ '+fmt((valor+g)/pessoas):'')); } };
