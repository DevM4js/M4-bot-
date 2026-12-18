// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iareceita',aliases:[],description:'IA cria receita com os ingredientes que você tem',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IARECEITA*\n━━━━━━━━━━━━━━━\n'+"Me fala os ingredientes que tem em casa!\n\n📌 Exemplo:\n$iareceita frango, batata, queijo e creme de leite"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Crie uma receita saborosa usando principalmente estes ingredientes: '+t+'. Inclua nome do prato, tempo de preparo, porções, lista de ingredientes com quantidades, passo a passo numerado e uma dica de chef. Se faltar algo essencial, sugira substituição.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
