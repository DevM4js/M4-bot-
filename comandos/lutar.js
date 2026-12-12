// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'lutar',aliases:['fight'],description:'Luta de anime, sem gore',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; } const alvo=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[])[0]; const nomeAlvo=alvo?'o oponente':'o bot'; if(Math.random()<0.5){ r.addXP(id,20); r.marcarMissao(id,'lutar'); await responder(sock,msg.key.remoteJid,msg,`⚔️ Luta de anime! Voce venceu ${nomeAlvo} com um golpe especial! +20 XP (sem gore, so cena de anime ✨)`); } else { u.vida=Math.max(10,u.vida-10); r.save(id,u); r.marcarMissao(id,'lutar'); await responder(sock,msg.key.remoteJid,msg,`⚔️ Luta de anime! Voce perdeu essa, mas continua de pe. Vida: ${u.vida}`); } } };
