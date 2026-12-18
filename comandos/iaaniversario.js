// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iaaniversario',aliases:[],description:'IA escreve mensagem de aniversário linda',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAANIVERSARIO*\n━━━━━━━━━━━━━━━\n'+"Pra quem é a mensagem?\n\n📌 Exemplo:\n$iaaniversario minha mãe que faz 60 anos"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Escreva 3 mensagens de aniversário em português para: '+t+'. Uma emocionante e longa, uma curta e carinhosa para WhatsApp, e uma engraçada. Personalize com o contexto dado, sem clichês exagerados.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
