// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
module.exports={name:'perfil',aliases:[],description:'RPG',
 async run(sock,msg,args){ const r=require('../utils/rpg'); const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; } await responder(sock,msg.key.remoteJid,msg,`👤 ${u.nome}\nLevel: ${u.level} | XP: ${u.xp}/${u.level*100}\nMoedas: ${u.moedas} 🪙${u.banco?` | Banco: ${u.banco} 🏦`:''}\nVida: ${u.vida} ❤️ | Energia: ${u.energia} ⚡${u.classe?`\nClasse: ${u.classe} ⚔️`:''}${u.emprego?`\nEmprego: ${u.emprego} 💼`:''}${u.cla?`\nClã: ${u.cla} 🏰`:''}`); } };
