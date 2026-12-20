// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'flashcardgerar',aliases:[],description:'Gera flashcards a partir de termo: definição',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'🃏 *FLASHCARDS*\n📌 Ex.: $flashcardgerar mitose: gera 2 células iguais; meiose: gera 4 células\nSepara cada cartão com ; e frente/verso com :');
const cartoes=t.split(';').map(s=>s.trim()).filter(Boolean).map(c=>{ const i=c.indexOf(':'); return i>0?[c.slice(0,i).trim(),c.slice(i+1).trim()]:null; }).filter(Boolean);
if(!cartoes.length) return responder(sock,jid,msg,'Usa o formato termo: definição, separando cartões com ;');
return responder(sock,jid,msg,'🃏 *FLASHCARDS* ('+cartoes.length+')\n\n'+cartoes.map((c,i)=>(i+1)+'. ❓ *'+c[0]+'*\n   💡 '+c[1]).join('\n\n')+'\n\n_Estuda cobrindo a resposta e tentando lembrar antes de olhar._');
 } };
