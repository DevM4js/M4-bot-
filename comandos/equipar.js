// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'equipar',aliases:['equip'],description:'Equipar arma/armadura do inventário: $equipar <item>',
 async run(sock,msg,args){
  const {id,u}=r.resolverConta(msg,sock);
  if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const item=r.acharItem(args);
  if(!item || item.tipo==='consumivel'){ await responder(sock,msg.key.remoteJid,msg,'🎽 Use: $equipar <item>\nEx: $equipar katana ou $equipar armadura de placas\nSeus itens: $inventario'); return; }
  if(!u.inventario.includes(item.id)){ await responder(sock,msg.key.remoteJid,msg,`Você não tem ${item.emoji} *${item.nome}* ainda.\nCompra na $loja por ${item.preco} moedas!`); return; }
  u.equipado[r.slotDoItem(item)]=item.id;
  r.save(id,u);
  await responder(sock,msg.key.remoteJid,msg,`🎽 Equipado: ${item.emoji} *${item.nome}*\n⚔️ Dano total: ${r.danoTotal(u)} • 🛡️ Defesa total: ${r.defesaTotal(u)}\nPronto pra encarar o $boss 👹`);
 } };
