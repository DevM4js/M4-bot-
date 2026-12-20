// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'numerarlinhas',aliases:[],description:'Numera linhas separadas por ponto e vírgula',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$numerarlinhas acordar; estudar; treinar');
const linhas=t.split(';').map(s=>s.trim()).filter(Boolean);
if(linhas.length<2) return responder(sock,jid,msg,'Separa as linhas com ;\nEx.: $numerarlinhas acordar; estudar; treinar');
return responder(sock,jid,msg,linhas.map((x,i)=>(i+1)+' | '+x).join('\n'));
 } };
