// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
module.exports={name:'fontegotico',aliases:[],description:'Fonte gótica (fraktur) pra nick/bio',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$fontegotico m4 bot');
const MAP=(()=>{const m={C:'\u212D',H:'\u210C',I:'\u2111',R:'\u211C',Z:'\u2128'};for(let i=0;i<26;i++){const mai=String.fromCharCode(65+i);if(!m[mai])m[mai]=String.fromCodePoint(0x1D504+i);m[String.fromCharCode(97+i)]=String.fromCodePoint(0x1D51E+i);}return m;})();
const out=[...norm(t)].map(c=>MAP[c]||c).join('');
return responder(sock,jid,msg,'✍️ '+out+'\n\n_Copia e cola onde quiser (nick, bio...). Acentos viram letra simples._');
 } };
