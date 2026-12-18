// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iafesta',aliases:[],description:'IA planeja festa completa',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAFESTA*\n━━━━━━━━━━━━━━━\n'+"Que festa você quer fazer?\n\n📌 Exemplo:\n$iafesta aniversário de 15 anos tema neon pra 50 pessoas"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Planeje esta festa por completo: '+t+'. Inclua tema e decoração, cardápio, playlist de músicas, brincadeiras/atividades, lista de compras e cronograma do dia. Dê dicas para economizar sem perder a graça.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
