// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'enquete',aliases:['poll','votacao'],description:'Cria enquete no grupo',
 async run(sock,msg,args){ const q=args.join(' '); if(!q){ await responder(sock,msg.key.remoteJid,msg,'Use: $enquete Voce gosta de pizza?'); return; } await responder(sock,msg.key.remoteJid,msg,`📊 *Enquete:* ${q}\n\n✅ Sim\n❌ Nao\nResponda com ✅ ou ❌`); } };
