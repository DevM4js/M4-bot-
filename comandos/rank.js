// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'rank',aliases:[],description:'Top jogadores do RPG por nivel e XP',
 async run(sock,msg,args){ const r=require('../utils/rpg'); const top=r.rank(); if(!top.length){ await responder(sock,msg.key.remoteJid,msg,'Ninguem jogando ainda. Use $criarconta'); return; } await responder(sock,msg.key.remoteJid,msg,'🏆 *Rank RPG*\n'+top.map((e,i)=>`${i+1}. ${e[1].nome} - Level ${e[1].level} (${e[1].xp} XP)`).join('\n')); } };
