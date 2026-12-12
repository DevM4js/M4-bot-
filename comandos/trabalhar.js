// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
module.exports={name:'trabalhar',aliases:[],description:'RPG',
 async run(sock,msg,args){ const r=require('../utils/rpg'); const id=msg.key.participant||msg.key.remoteJid; let u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; } const agora=Date.now(); if(agora-u.ultimoTrabalho<60000){ await responder(sock,msg.key.remoteJid,msg,'Espere 1 minuto para trabalhar de novo.'); return; } let g=20+Math.floor(Math.random()*30); if(u.emprego) g+=10; u.moedas+=g; u.ultimoTrabalho=agora; r.addXP(id,10); r.save(id,u); r.marcarMissao(id,'trabalhar'); await responder(sock,msg.key.remoteJid,msg,`💼 Você trabalhou${u.emprego?` como ${u.emprego}`:''} e ganhou *${g}* moedas! +10 XP`); } };
