// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'alimentar',aliases:['feed'],description:'Alimenta seu pet por 10 moedas: $alimentar <numero>',
 async run(sock,msg,args){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const pets=u.pets||[];
  const n=parseInt(args[0]);
  if(!n||n<1||n>pets.length){ await responder(sock,msg.key.remoteJid,msg,'Use: $alimentar <numero do pet>\nVeja seus pets com $pets'); return; }
  if(u.moedas<10){ await responder(sock,msg.key.remoteJid,msg,`Voce precisa de 10 moedas para alimentar. Voce tem ${u.moedas}.`); return; }
  const p=pets[n-1];
  u.moedas-=10; p.fome=Math.max(0,(p.fome||50)-30); r.save(id,u);
  await responder(sock,msg.key.remoteJid,msg, p.fome===0 ? `🍖 Voce alimentou *${p.nome}*! Ele esta de barriga cheia! (fome: 0/100)\n💰 Saldo: ${u.moedas} moedas.` : `🍖 Voce alimentou *${p.nome}*! Fome dele agora: ${p.fome}/100\n💰 Saldo: ${u.moedas} moedas.`); } };
