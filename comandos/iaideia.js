// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iaideia',aliases:[],description:'IA gera ideias criativas sobre um tema',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAIDEIA*\n━━━━━━━━━━━━━━━\n'+"Me conta o tema que eu gero ideias!\n\n📌 Exemplo:\n$iaideia vídeos pro TikTok de culinária"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Gere 7 ideias criativas, variadas e viáveis sobre: '+t+'. Numere cada ideia com título curto em negrito e 1 frase explicando. Termine indicando a ideia com maior potencial e por quê.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
