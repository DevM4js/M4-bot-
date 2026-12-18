// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iaestudo',aliases:[],description:'IA explica e ensina qualquer matéria',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAESTUDO*\n━━━━━━━━━━━━━━━\n'+"Qual matéria ou dúvida?\n\n📌 Exemplo:\n$iaestudo equação do segundo grau"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Ensine o tema a seguir como um ótimo professor particular: '+t+'. Estrutura: explicação simples com analogia do dia a dia, os pontos principais, um exemplo resolvido passo a passo e 2 exercícios rápidos para praticar (com gabarito no fim).');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
