// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'romanoparanumero',aliases:[],description:'Número romano de volta pra arábico (XIV = 14)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$romanoparanumero XIV');
const r=t.toUpperCase().replace(/\s+/g,'');
if(!/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(r)||!r) return responder(sock,jid,msg,'❌ Romano inválido. Ex.: $romanoparanumero XIV');
const V={I:1,V:5,X:10,L:50,C:100,D:500,M:1000}; let total=0;
for(let i=0;i<r.length;i++){ const atual=V[r[i]], prox=V[r[i+1]]||0; total+=atual<prox?-atual:atual; }
return responder(sock,jid,msg,'🏛️ *'+r+'* = *'+total+'*');
 } };
