// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'energiacinetica',aliases:[],description:'Energia cinética (Ec = m·v²/2)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$energiacinetica 2 10');
const [m,v]=args.map(x=>Number(String(x).replace(',','.')));
if(!(m>0)||!isFinite(v)) return responder(sock,jid,msg,'📌 Use: $energiacinetica <massa kg> <velocidade m/s>\nEx.: $energiacinetica 2 10');
return responder(sock,jid,msg,'⚡ *ENERGIA CINÉTICA*\n\nEc = m·v²/2 = '+m+' × '+v+'² ÷ 2 = *'+(m*v*v/2).toFixed(1).replace('.',',')+' J*');
 } };
