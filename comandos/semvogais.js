// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'semvogais',aliases:[],description:'Texto sem vogais (jogo de adivinhar)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$semvogais computador');
const out=t.replace(/[aeiouáàâãéèêíïóôõöúü]/gi,'');
return responder(sock,jid,msg,'🙊 '+out+'\n\n_Quem adivinha o original?_');
 } };
