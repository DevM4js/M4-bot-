// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
module.exports={name:'inventario',aliases:[],description:'RPG',
 async run(sock,msg,args){ const r=require('../utils/rpg'); const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; } await responder(sock,msg.key.remoteJid,msg,`🎒 Inventario: ${u.inventario.length?u.inventario.join(', '):'vazio'}\nUse $loja para comprar.`); } };
