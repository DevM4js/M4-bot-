// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iaresenha',aliases:[],description:'IA faz resenha de filme, série, livro ou jogo',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IARESENHA*\n━━━━━━━━━━━━━━━\n'+"Qual obra você quer resenha?\n\n📌 Exemplo:\n$iaresenha filme Interestelar"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Escreva uma resenha envolvente e sem spoilers importantes sobre: '+t+'. Inclua: do que se trata, pontos fortes, pontos fracos, para quem é recomendado, nota de 0 a 10 justificada e uma obra parecida para quem gostar.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
