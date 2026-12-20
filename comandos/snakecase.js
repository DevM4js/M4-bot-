// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
module.exports={name:'snakecase',aliases:[],description:'Texto em snake_case',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$snakecase nome do usuario');
const p=norm(t).split(/[^a-z0-9]+/).filter(Boolean);
if(!p.length) return responder(sock,jid,msg,'Manda palavras com letras, ex.: $snakecase nome do usuario');
const out=p.join('_');
return responder(sock,jid,msg,'🔤 *SNAKECASE*\n\n'+out);
 } };
