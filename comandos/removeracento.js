// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'removeracento',aliases:[],description:'Remove acentos do texto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'✂️ *REMOVER ACENTO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$removeracento ação, coração e açaí'); return; }
  const out=t.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  await responder(sock,jid,msg,'✂️ *SEM ACENTO*\n━━━━━━━━━━━━━━━\n'+out); } };
