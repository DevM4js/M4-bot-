// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iaemail',aliases:[],description:'IA escreve e-mail profissional pronto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAEMAIL*\n━━━━━━━━━━━━━━━\n'+"Me conta o que precisa dizer e pra quem!\n\n📌 Exemplo:\n$iaemail pedir prorrogação de prazo pro meu chefe"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Escreva um e-mail profissional, educado e direto em português sobre: '+t+'. Inclua assunto sugerido, saudação adequada, corpo bem estruturado e despedida. Deixe [colchetes] onde a pessoa deve preencher dados pessoais.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
