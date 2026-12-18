// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'ianegocio',aliases:[],description:'IA ajuda com ideia de negócio',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IANEGOCIO*\n━━━━━━━━━━━━━━━\n'+"Me conta sua ideia ou área!\n\n📌 Exemplo:\n$ianegocio vender marmita fitness no meu bairro"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Analise esta ideia de negócio como um consultor experiente: '+t+'. Inclua: público-alvo, como ganhar dinheiro, investimento inicial estimado, primeiros 5 passos práticos, principais riscos e uma ideia de diferencial para se destacar da concorrência. Seja honesto sobre viabilidade.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
