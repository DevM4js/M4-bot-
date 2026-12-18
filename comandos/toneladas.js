// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'toneladas',aliases:[],description:'Converte toneladas em kg, libras e arrobas',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const bruto=(args[0]||'').toLowerCase();
  const emKg=/kg$/.test(bruto); const v=num(bruto.replace(/kg$/,''));
  if(isNaN(v)||v<=0){ await responder(sock,jid,msg,'⚖️ *TONELADAS*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $toneladas 2,5\n• $toneladas 750kg'); return; }
  const kg=emKg?v:v*1000;
  await responder(sock,jid,msg,'⚖️ *PESO*\n━━━━━━━━━━━━━━━\n🏋️ Toneladas: *'+fmt(kg/1000,3)+' t*\n⚖️ Quilos: *'+fmt(kg,0)+' kg*\n🇺🇸 Libras: '+fmt(kg*2.20462,0)+' lb\n🐂 Arrobas: '+fmt(kg/15,1)+' @\n🐘 Equivale a ~'+fmt(kg/6000,2)+' elefantes africanos'); } };
