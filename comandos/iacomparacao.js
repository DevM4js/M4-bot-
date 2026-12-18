// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iacomparacao',aliases:[],description:'IA compara duas coisas e diz qual vale mais',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IACOMPARACAO*\n━━━━━━━━━━━━━━━\n'+"O que você quer comparar?\n\n📌 Exemplo:\n$iacomparacao iPhone 15 vs Galaxy S24"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Compare de forma imparcial e detalhada: '+t+'. Analise os critérios mais importantes para quem vai escolher, pontos fortes e fracos de cada lado em lista, para quem cada um é melhor e um veredito final direto.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
