// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iaxaveco',aliases:[],description:'IA cria xaveco criativo e respeitoso',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IAXAVECO*\n━━━━━━━━━━━━━━━\n'+"Me conta o contexto!\n\n📌 Exemplo:\n$iaxaveco menina que gosta de astronomia"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Crie 5 cantadas/xavecos criativos, engraçados e RESPEITOSOS (nada vulgar ou ofensivo) para este contexto: '+t+'. Varie o estilo: um fofo, um engraçado, um inteligente, um direto e um com trocadilho. Numere cada um.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
