// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'temporizador',aliases:[],description:'Timer que avisa quando o tempo acaba',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const bruto=(args[0]||'').toLowerCase();
  const m=bruto.match(/^(\d+(?:[.,]\d+)?)(s|seg|m|min|h)?$/);
  if(!m){ await responder(sock,jid,msg,'⏰ *TEMPORIZADOR*\n━━━━━━━━━━━━━━━\nEu conto o tempo e te aviso aqui quando acabar!\n\n📌 Exemplos:\n• $temporizador 30s — 30 segundos\n• $temporizador 5m — 5 minutos\n• $temporizador 1h — 1 hora\n• $temporizador 90 — 90 segundos\n\n⏳ Máximo: 2 horas'); return; }
  let seg=parseFloat(m[1].replace(',','.')); const un=m[2]||'s';
  if(un==='m'||un==='min') seg*=60; if(un==='h') seg*=3600;
  if(seg<1||seg>7200){ await responder(sock,jid,msg,'⚠️ Tempo inválido: use entre 1 segundo e 2 horas.'); return; }
  const nome=msg.pushName||'amigo(a)'; const rotulo=seg>=3600?(seg/3600)+'h':seg>=60?(seg/60)+' min':seg+'s';
  await responder(sock,jid,msg,'⏰ *TEMPORIZADOR LIGADO!*\n━━━━━━━━━━━━━━━\n⏳ Daqui a *'+rotulo+'* eu te aviso aqui, '+nome+'! 🔔');
  setTimeout(async()=>{ try{ await responder(sock,jid,msg,'🔔🔔🔔 *TEMPO ESGOTADO!* 🔔🔔🔔\n━━━━━━━━━━━━━━━\n⏰ '+nome+', seu temporizador de *'+rotulo+'* acabou!'); }catch(e){} },seg*1000); } };
