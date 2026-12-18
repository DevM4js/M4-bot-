// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iamarketing',aliases:[],description:'IA cria estratégia de marketing e posts',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAMARKETING*\n━━━━━━━━━━━━━━━\n'+"O que você quer divulgar?\n\n📌 Exemplo:\n$iamarketing barbearia nova no bairro"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Crie uma estratégia de marketing prática para: '+t+'. Inclua: posicionamento, 5 ideias de posts para Instagram/TikTok com gancho inicial, uma promoção de lançamento e o que postar nos stories durante a semana. Foco em baixo custo.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
