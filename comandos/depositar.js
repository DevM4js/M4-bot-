// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'depositar',aliases:['deposit','banco'],description:'Deposita moedas no banco: $depositar <valor|all>',
 async run(sock,msg,args){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  if(u.banco===undefined) u.banco=0;
  const arg=(args[0]||'').toLowerCase();
  const q=arg==='all'?u.moedas:parseInt(arg);
  if(!q||q<=0){ await responder(sock,msg.key.remoteJid,msg,'Use: $depositar <valor> ou $depositar all\nEx: $depositar 50'); return; }
  if(q>u.moedas){ await responder(sock,msg.key.remoteJid,msg,`Voce so tem ${u.moedas} moedas na carteira.`); return; }
  u.moedas-=q; u.banco+=q; r.save(id,u);
  await responder(sock,msg.key.remoteJid,msg,`🏦 Voce depositou *${q}* moedas no banco!\n💰 Carteira: ${u.moedas} | 🏦 Banco: ${u.banco}`); } };
