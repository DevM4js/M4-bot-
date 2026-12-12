// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const precos={espada:50,escudo:40,pocao:20,armadura:80};
module.exports={name:'vender',aliases:['sell'],description:'Vende um item do inventario: $vender <item>',
 async run(sock,msg,args){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const item=(args[0]||'').toLowerCase();
  if(!item){ await responder(sock,msg.key.remoteJid,msg,'Use: $vender <item>\nEx: $vender espada\nVeja seus itens com $inventario'); return; }
  const i=u.inventario.indexOf(item);
  if(i<0){ await responder(sock,msg.key.remoteJid,msg,`Voce nao tem *${item}* no inventario.`); return; }
  const valor=Math.floor((precos[item]||20)/2);
  u.inventario.splice(i,1); u.moedas+=valor; r.save(id,u);
  await responder(sock,msg.key.remoteJid,msg,`💰 Voce vendeu *${item}* por ${valor} moedas!\nSeu saldo: ${u.moedas} moedas.`); } };
