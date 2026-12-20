// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'erroscomunsportugues',aliases:[],description:'Erros de português que todo mundo comete',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *ERROS COMUNS*\n\n❌ "fazem dois anos" → ✅ *faz* dois anos (tempo = impessoal)\n❌ "haviam muitas pessoas" → ✅ *havia* muitas pessoas\n❌ "para mim fazer" → ✅ *para eu fazer* (antes de verbo é eu)\n❌ "menas gente" → ✅ *menos* gente (menos não flexiona)\n❌ "seje" → ✅ *seja*\n❌ "derrepente" → ✅ *de repente*\n❌ "concerteza" → ✅ *com certeza*\n❌ "ao invés de estudar, ele dormiu" → ✅ *em vez de* (invés = contrário)');
 } };
