// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
module.exports={name:'fontenegrito',aliases:[],description:'Fonte negrito Unicode pra nick/bio',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$fontenegrito m4 bot');
const MAP=(()=>{const m={};for(let i=0;i<26;i++){m[String.fromCharCode(97+i)]=String.fromCodePoint(0x1D41A+i);m[String.fromCharCode(65+i)]=String.fromCodePoint(0x1D400+i);}for(let i=0;i<10;i++)m[i]=String.fromCodePoint(0x1D7CE+i);return m;})();
const out=[...norm(t)].map(c=>MAP[c]||c).join('');
return responder(sock,jid,msg,'✍️ '+out+'\n\n_Copia e cola onde quiser (nick, bio...). Acentos viram letra simples._');
 } };
