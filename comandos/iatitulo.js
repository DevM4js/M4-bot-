// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iatitulo',aliases:[],description:'IA cria títulos chamativos',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IATITULO*\n━━━━━━━━━━━━━━━\n'+"Título pra quê?\n\n📌 Exemplo:\n$iatitulo vídeo ensinando a fazer bolo de cenoura"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Crie 10 títulos chamativos e que geram curiosidade (sem clickbait mentiroso) para: '+t+'. Varie os estilos: pergunta, número, como fazer, erro comum e promessa de resultado. Marque os 3 melhores com ⭐.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
