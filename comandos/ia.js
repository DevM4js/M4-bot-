// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar } = require('../utils/ia');
module.exports={name:'ia',aliases:['ai','chatgpt','perguntar','gemini','gpt'],description:'Pergunte a IA (API gratis, sem chave)',
 async run(sock,msg,args){
  const pergunta=args.join(' ');
  if(!pergunta){ await responder(sock,msg.key.remoteJid,msg,'Use: $ia qual e a capital do Japao?'); return; }
  await responder(sock,msg.key.remoteJid,msg,'🤖 Pensando...');
  const txt=await perguntar(pergunta);
  if(!txt){ await responder(sock,msg.key.remoteJid,msg,'A IA não respondeu agora 😅\nEla é gratuita e tem limite de 100 perguntas por dia — se estourou, tenta de novo amanhã ou mais tarde.'); return; }
  await responder(sock,msg.key.remoteJid,msg,`${txt}`);
 } };
