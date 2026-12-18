// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iaplano',aliases:[],description:'IA monta um plano de ação passo a passo',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAPLANO*\n━━━━━━━━━━━━━━━\n'+"Me conta seu objetivo que eu monto o plano!\n\n📌 Exemplo:\n$iaplano aprender inglês em 6 meses estudando 1h por dia"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Monte um plano de ação realista e passo a passo para: '+t+'. Divida em fases com prazos, tarefas concretas de cada fase, recursos gratuitos quando possível e como medir o progresso. Seja prático, nada genérico.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
