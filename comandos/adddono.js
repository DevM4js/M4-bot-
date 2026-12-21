// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const config=require('../config'); const db=require('../utils/db');
module.exports={name:'adddono',aliases:['addowner'],description:'Adiciona numero dono (so dono)',
 async run(sock,msg,args){ const isOwner=require('../utils/grupo').ehDono(msg,sock); if(!isOwner){ await responder(sock,msg.key.remoteJid,msg,'So o dono pode usar.'); return; } const num=(args[0]||'').replace(/[^0-9]/g,''); if(!num){ await responder(sock,msg.key.remoteJid,msg,'Use: $adddono 55xxxxxxxxxxx'); return; } const cfg=db.read('config.json',{prefix:'$',owners:[]}); if(!Array.isArray(cfg.owners)) cfg.owners=[]; if(!cfg.owners.includes(num)) cfg.owners.push(num); db.write('config.json',cfg); await responder(sock,msg.key.remoteJid,msg,`👑 ${num} agora e dono!`); } };
