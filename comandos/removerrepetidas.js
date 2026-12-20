// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
module.exports={name:'removerrepetidas',aliases:[],description:'Remove palavras repetidas mantendo a ordem',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$removerrepetidas o gato e o gato dorme');
const vistos=new Set(); const out=[];
for(const w of t.split(/\s+/)){ const k=norm(w); if(!vistos.has(k)){vistos.add(k);out.push(w);} }
return responder(sock,jid,msg,'🧹 '+out.join(' '));
 } };
