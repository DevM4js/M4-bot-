// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const config=require('../config'); const db=require('../utils/db');
module.exports={name:'resetrank',aliases:[],description:'Zera o ranking de nivel/XP (so dono)',
 async run(sock,msg,args){ const isOwner=require('../utils/grupo').ehDono(msg,sock); if(!isOwner){ await responder(sock,msg.key.remoteJid,msg,'So o dono pode usar.'); return; } db.write('xp.json',{}); await responder(sock,msg.key.remoteJid,msg,'🏆 Ranking de nível/XP zerado!\nTodo mundo começa do zero agora.'); } };
