// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iarotina',aliases:[],description:'IA monta uma rotina personalizada',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAROTINA*\n━━━━━━━━━━━━━━━\n'+"Me conta seu objetivo e horários!\n\n📌 Exemplo:\n$iarotina rotina de estudos pra quem trabalha das 8h às 18h"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Monte uma rotina diária detalhada com horários para: '+t+'. Inclua pausas, sono e tempo livre de forma realista. Apresente como lista de horários e termine com 3 dicas para manter a rotina.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
