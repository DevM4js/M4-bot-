// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
module.exports={name:'slugtexto',aliases:[],description:'Transforma texto em slug de URL (meu-texto-assim)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$slugtexto Meu Texto de Exemplo');
const out=norm(t).replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
return responder(sock,jid,msg,out?('🔗 *SLUG*\n\n'+out):'Não sobrou letra nem número pra montar o slug.');
 } };
