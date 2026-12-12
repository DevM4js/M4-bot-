// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'binario',aliases:['binary'],description:'Texto para binario',
 async run(sock,msg,args){ const t=args.join(' '); if(!t){ await responder(sock,msg.key.remoteJid,msg,'Use: $binario ola'); return; } await responder(sock,msg.key.remoteJid,msg,`💻 ${t.split('').map(c=>c.charCodeAt(0).toString(2).padStart(8,'0')).join(' ')}`); } };
