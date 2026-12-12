// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const precos={espada:50,escudo:40,pocao:20,armadura:80};
module.exports={name:'comprar',aliases:[],description:'Comprar item da loja',
 async run(sock,msg,args){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; } const item=(args[0]||'').toLowerCase(); if(!precos[item]){ await responder(sock,msg.key.remoteJid,msg,'Use: $comprar espada | escudo | pocao | armadura'); return; } if(u.moedas<precos[item]){ await responder(sock,msg.key.remoteJid,msg,'Moedas insuficientes. Use $trabalhar'); return; } u.moedas-=precos[item]; u.inventario.push(item); r.save(id,u); await responder(sock,msg.key.remoteJid,msg,`✅ Voce comprou *${item}* por ${precos[item]} moedas!`); } };
