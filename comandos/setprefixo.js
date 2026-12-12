// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const config=require('../config'); const db=require('../utils/db');
module.exports={name:'setprefixo',aliases:['setprefix'],description:'Muda o prefixo (so dono)',
 async run(sock,msg,args){ const isOwner=require('../utils/grupo').ehDono(msg,sock); if(!isOwner){ await responder(sock,msg.key.remoteJid,msg,'So o dono pode usar.'); return; } const novo=args[0]; if(!novo){ await responder(sock,msg.key.remoteJid,msg,'Use: $setprefixo !'); return; } const cfg=db.read('config.json',{prefix:'$',owners:[]}); cfg.prefix=novo; db.write('config.json',cfg); config.prefix=novo; await responder(sock,msg.key.remoteJid,msg,`Prefixo mudado para *${novo}*\nReinicie o bot para aplicar em tudo, ou ja use ${novo}menu`); } };
