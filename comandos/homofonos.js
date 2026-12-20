// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'homofonos',aliases:[],description:'Palavras com mesmo som e escrita diferente',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *HOMÓFONOS*\n\n*concerto* (show) × *conserto* (reparo)\n*cela* (prisão) × *sela* (do cavalo)\n*censo* (contagem) × *senso* (juízo)\n*acento* (sinal) × *assento* (cadeira)\n*comprimento* (tamanho) × *cumprimento* (saudação)\n*tacha* (prego) × *taxa* (cobrança)\n*sessão* (reunião/filme) × *seção* (parte) × *cessão* (ceder)\n*viagem* (substantivo) × *viajem* (verbo: que eles viajem)');
 } };
