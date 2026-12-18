// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar }=require('../utils/ia');
module.exports={name:'iaslogan',aliases:[],description:'IA cria slogans para marca ou negócio',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🤖 *IASLOGAN*\n━━━━━━━━━━━━━━━\n'+"Qual é o negócio/marca?\n\n📌 Exemplo:\n$iaslogan pizzaria artesanal do bairro"); return; }
  await responder(sock,jid,msg,'🤖 Pensando... ✨');
  const txt=await perguntar('Responda em português do Brasil, direto e útil, formatado para WhatsApp (use *negrito* e emojis com moderação, sem tabelas). '+'Crie 8 slogans curtos, memoráveis e profissionais para: '+t+'. Varie o tom: divertido, premium, direto e emocional. Explique em meia frase a ideia de cada um e marque seu favorito com ⭐.');
  if(!txt){ await responder(sock,jid,msg,'😅 A IA não respondeu agora (serviço grátis com limite diário).\nTenta de novo daqui a pouco!'); return; }
  await responder(sock,jid,msg,txt); } };
