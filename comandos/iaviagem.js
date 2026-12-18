// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iaviagem',aliases:[],description:'IA monta roteiro de viagem completo',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAVIAGEM*\n━━━━━━━━━━━━━━━\n'+"Pra onde você vai e por quantos dias?\n\n📌 Exemplo:\n$iaviagem 3 dias em Salvador gastando pouco"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Monte um roteiro de viagem dia a dia para: '+t+'. Inclua pontos turísticos imperdíveis, onde comer bem e barato, dicas de transporte, estimativa de gastos e um segredo que só quem conhece o lugar sabe.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
