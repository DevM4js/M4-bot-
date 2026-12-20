// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'conjuntosnumericos',aliases:[],description:'Conjuntos numéricos N, Z, Q, I, R',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🔢 *CONJUNTOS NUMÉRICOS*\n\n*N* naturais: 0, 1, 2, 3... (contar)\n*Z* inteiros: ..., -2, -1, 0, 1, 2...\n*Q* racionais: frações e decimais exatos/periódicos (1/2, 0,75, 0,333...)\n*I* irracionais: decimais infinitos não periódicos (π, √2, e)\n*R* reais: racionais + irracionais (a reta numérica inteira)\n_N ⊂ Z ⊂ Q ⊂ R, e I completa os reais._');
 } };
