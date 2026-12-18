// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iaexplicacao',aliases:[],description:'IA explica qualquer coisa de forma simples',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAEXPLICACAO*\n━━━━━━━━━━━━━━━\n'+"O que você quer entender?\n\n📌 Exemplo:\n$iaexplicacao como funciona a inflação"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Explique de forma simples, como para um amigo inteligente que nunca ouviu falar do assunto: '+t+'. Use uma analogia do cotidiano, evite jargões (ou explique os que usar), e termine com um resumo em 1 frase.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
