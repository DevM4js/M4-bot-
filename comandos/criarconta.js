// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'criarconta',aliases:[],description:'Cria sua conta no RPG (moedas, nivel e aventura)',
 async run(sock,msg,args){ const r=require('../utils/rpg'); const {id,u:existente}=r.resolverConta(msg,sock); if(existente){ await responder(sock,msg.key.remoteJid,msg,'Voce ja tem conta! Use $perfil'); return; } r.criar(id, msg.pushName||'Jogador'); await responder(sock,msg.key.remoteJid,msg,'⚔️ Bem-vindo(a) à aventura! Sua conta tá pronta! 🎉\nLevel 1 | 100 moedas | Vida 100 | Energia 100\nVê tudo com $perfil e escolhe sua classe com $classe'); } };
