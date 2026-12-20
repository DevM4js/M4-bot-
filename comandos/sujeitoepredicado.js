// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'sujeitoepredicado',aliases:[],description:'Sujeito e predicado sem complicação',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *SUJEITO × PREDICADO*\n\n*Sujeito* = de quem se fala. *Predicado* = o que se fala dele (tem o verbo).\nEx.: *Os alunos* (sujeito) *estudaram para a prova* (predicado).\nPergunta pro verbo: quem estudou? → Os alunos = sujeito.\nSujeito pode estar oculto: (Eu) Cheguei cedo.\nSem sujeito (fenômeno da natureza / haver = existir): Choveu ontem. Há vagas.\n_Predicado verbal: verbo de ação. Nominal: verbo de ligação + característica (Ela é feliz). Verbo-nominal: os dois._');
 } };
