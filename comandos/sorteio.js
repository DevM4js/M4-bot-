// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = { name:'sorteio', aliases:['sortear'], description:'Sorteio',
 async run(sock,msg,args){ const items=args.join(' ').split(',').map(s=>s.trim()).filter(Boolean); if(items.length<2){ await responder(sock,msg.key.remoteJid,msg,'Use: $sorteio Ana, Bruno, Carla'); return; } await responder(sock,msg.key.remoteJid,msg,`🎲 Sorteado: *${items[Math.floor(Math.random()*items.length)]}*`); } };
