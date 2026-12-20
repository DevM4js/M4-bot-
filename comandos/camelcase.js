// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
module.exports={name:'camelcase',aliases:[],description:'Texto em camelCase (pra variável)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$camelcase nome do usuario');
const p=norm(t).split(/[^a-z0-9]+/).filter(Boolean);
if(!p.length) return responder(sock,jid,msg,'Manda palavras com letras, ex.: $camelcase nome do usuario');
const out=p[0]+p.slice(1).map(w=>w[0].toUpperCase()+w.slice(1)).join('');
return responder(sock,jid,msg,'🔤 *CAMELCASE*\n\n'+out);
 } };
