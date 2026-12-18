// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iavendas',aliases:[],description:'IA escreve texto de vendas que converte',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAVENDAS*\n━━━━━━━━━━━━━━━\n'+"O que você está vendendo?\n\n📌 Exemplo:\n$iavendas tênis de corrida por 199 reais"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Escreva um texto de vendas persuasivo para WhatsApp/Instagram sobre: '+t+'. Use gancho forte na primeira linha, benefícios (não só características), prova/urgência sem mentir e chamada para ação clara no fim. Entregue 2 versões: uma curta e uma completa.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
