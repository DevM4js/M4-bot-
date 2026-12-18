// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iagramatica',aliases:[],description:'IA tira dúvida de gramática do português',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAGRAMATICA*\n━━━━━━━━━━━━━━━\n'+"Qual sua dúvida de português?\n\n📌 Exemplo:\n$iagramatica diferença entre mas e mais"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Explique esta dúvida de gramática do português de forma simples e definitiva: '+t+'. Use exemplos corretos e errados lado a lado, uma regra fácil de memorizar (macete) e um mini teste rápido no fim com gabarito.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
