// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'vender',aliases:['sell'],description:'Vende um item do inventário: $vender <item>',
 async run(sock,msg,args){
  const {id,u}=r.resolverConta(msg,sock);
  if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const item=r.acharItem(args);
  if(!item){ await responder(sock,msg.key.remoteJid,msg,'Use: $vender <item>\nEx: $vender espada\nVeja seus itens com $inventario'); return; }
  const i=u.inventario.indexOf(item.id);
  if(i<0){ await responder(sock,msg.key.remoteJid,msg,`Você não tem ${item.emoji} *${item.nome}* no inventário.`); return; }
  const valor=Math.floor(item.preco/2);
  u.inventario.splice(i,1);
  const slot=r.slotDoItem(item);
  if(u.equipado[slot]===item.id && !u.inventario.includes(item.id)) delete u.equipado[slot];
  u.moedas+=valor; r.save(id,u);
  await responder(sock,msg.key.remoteJid,msg,`💰 Você vendeu ${item.emoji} *${item.nome}* por ${valor} moedas!\nSeu saldo: ${u.moedas} moedas.`);
 } };
