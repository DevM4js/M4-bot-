// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'contarfrases',aliases:[],description:'Conta frases e média de palavras por frase',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$contarfrases O gato dormiu. O cachorro correu!');
const frases=t.split(/[.!?…]+/).map(s=>s.trim()).filter(Boolean);
const total=frases.reduce((a,f)=>a+f.split(/\s+/).filter(Boolean).length,0);
const maior=frases.reduce((a,f)=>f.length>a.length?f:a,'');
return responder(sock,jid,msg,'📝 *FRASES DO TEXTO*\n\n💬 Frases: *'+frases.length+'*\n📊 Média: *'+(frases.length?(total/frases.length).toFixed(1).replace('.',','):'0')+'* palavras por frase\n🏆 Maior frase: "'+maior+'"');
 } };
