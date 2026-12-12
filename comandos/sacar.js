// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'sacar',aliases:['withdraw','retirar'],description:'Saca moedas do banco: $sacar <valor|all>',
 async run(sock,msg,args){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  if(u.banco===undefined) u.banco=0;
  const arg=(args[0]||'').toLowerCase();
  const q=arg==='all'?u.banco:parseInt(arg);
  if(!q||q<=0){ await responder(sock,msg.key.remoteJid,msg,'Use: $sacar <valor> ou $sacar all\nEx: $sacar 50'); return; }
  if(q>u.banco){ await responder(sock,msg.key.remoteJid,msg,`Voce so tem ${u.banco} moedas no banco.`); return; }
  u.banco-=q; u.moedas+=q; r.save(id,u);
  await responder(sock,msg.key.remoteJid,msg,`🏦 Voce sacou *${q}* moedas do banco!\n💰 Carteira: ${u.moedas} | 🏦 Banco: ${u.banco}`); } };
