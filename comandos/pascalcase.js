// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
module.exports={name:'pascalcase',aliases:[],description:'Texto em PascalCase (pra classe/componente)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$pascalcase nome do usuario');
const p=norm(t).split(/[^a-z0-9]+/).filter(Boolean);
if(!p.length) return responder(sock,jid,msg,'Manda palavras com letras, ex.: $pascalcase nome do usuario');
const out=p.map(w=>w[0].toUpperCase()+w.slice(1)).join('');
return responder(sock,jid,msg,'🔤 *PASCALCASE*\n\n'+out);
 } };
