// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
module.exports={name:'toprep',aliases:['topreputacao'],description:'Ranking de reputacao',
 async run(sock,msg){ const all=db.read('reputacao.json',{}); const list=Object.entries(all).filter(([id,p])=>id!=='__votos'&&typeof p==='number').sort((a,b)=>b[1]-a[1]).slice(0,10);
  if(!list.length){ await responder(sock,msg.key.remoteJid,msg,'⭐ Ninguem tem reputacao ainda.\nUse: $rep + @pessoa'); return; }
  await sock.sendMessage(msg.key.remoteJid,{text:'⭐ *TOP REPUTACAO*\n\n'+list.map(([id,p],i)=>`${i+1}. @${id.split('@')[0]} — ${p} pontos`).join('\n'),mentions:list.map(([id])=>id)},{quoted:msg}); } };
