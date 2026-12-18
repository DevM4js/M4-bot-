// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iaentrevista',aliases:[],description:'IA treina você para entrevista de emprego',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAENTREVISTA*\n━━━━━━━━━━━━━━━\n'+"Qual vaga você quer?\n\n📌 Exemplo:\n$iaentrevista vaga de vendedor em loja de roupas"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Prepare a pessoa para uma entrevista de emprego para: '+t+'. Inclua: as 6 perguntas mais prováveis com sugestão de como responder, como se apresentar em 1 minuto, perguntas inteligentes para fazer ao entrevistador e erros que eliminam candidatos.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
