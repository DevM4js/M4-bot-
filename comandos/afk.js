// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'afk',aliases:[],description:'AFK',
 async run(sock,msg,args){ await responder(sock,msg.key.remoteJid,msg,`😴 Voce esta AFK. Motivo: ${args.join(' ')||'sem motivo'}`); } };
