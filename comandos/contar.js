// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'contar',aliases:['count'],description:'Conta letras e palavras',
 async run(sock,msg,args){ const t=args.join(' '); if(!t){ await responder(sock,msg.key.remoteJid,msg,'Use: $contar seu texto aqui'); return; } await responder(sock,msg.key.remoteJid,msg,`🔢 Letras: ${t.length}\nPalavras: ${t.split(/\s+/).length}`); } };
