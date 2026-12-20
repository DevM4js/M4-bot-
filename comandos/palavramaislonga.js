// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'palavramaislonga',aliases:[],description:'Maior e menor palavra do texto + média',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$palavramaislonga o elefante comeu amendoim');
const p=t.split(/\s+/).map(w=>w.replace(/[^\p{L}\p{N}]/gu,'')).filter(Boolean);
if(!p.length) return responder(sock,jid,msg,'Manda um texto com palavras.');
const maior=p.reduce((a,w)=>w.length>a.length?w:a); const menor=p.reduce((a,w)=>w.length<a.length?w:a);
const media=(p.reduce((a,w)=>a+w.length,0)/p.length).toFixed(1).replace('.',',');
return responder(sock,jid,msg,'🏆 Maior: *'+maior+'* ('+maior.length+' letras)\n🐜 Menor: *'+menor+'* ('+menor.length+' letras)\n📊 Média: '+media+' letras por palavra');
 } };
