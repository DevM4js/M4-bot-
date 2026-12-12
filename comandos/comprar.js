// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'comprar',aliases:[],description:'Comprar arma/armadura da loja RPG: $comprar <item>',
 async run(sock,msg,args){
  const {id,u}=r.resolverConta(msg,sock);
  if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const item=r.acharItem(args);
  if(!item){ await responder(sock,msg.key.remoteJid,msg,'🛒 Use: $comprar <item>\nEx: $comprar katana, $comprar armadura de placas ou $comprar 5\nVeja tudo com $loja'); return; }
  if(u.moedas<item.preco){ await responder(sock,msg.key.remoteJid,msg,`💸 Você não tem dinheiro suficiente!\n${item.emoji} *${item.nome}* custa ${item.preco.toLocaleString('pt-BR')} moedas e você tem ${u.moedas.toLocaleString('pt-BR')}.\nGanha mais com $trabalhar, $minerar (e vende no $mercador) ou derrotando chefões no $boss 👹${(u.banco||0)+u.moedas>=item.preco?`\n🏦 Você tem ${u.banco.toLocaleString('pt-BR')} na conta: saca com $sacar ${item.preco-u.moedas} e compra!`:''}`); return; }
  if(item.tipo!=='consumivel' && u.inventario.includes(item.id)){ await responder(sock,msg.key.remoteJid,msg,`✅ Você já tem esse item: ${item.emoji} *${item.nome}*\nNão debitei nada. Equipa com $equipar ${item.nome.toLowerCase()}`); return; }
  if(u.level<item.nivelMin){ await responder(sock,msg.key.remoteJid,msg,`🔒 *${item.nome}* pede nível RPG ${item.nivelMin} e você tá no ${u.level}.\nSobe de nível lutando com $boss e $treinar!`); return; }
  u.moedas-=item.preco;
  u.inventario.push(item.id);
  // Equipa sozinho se o slot estiver vazio (ou for melhor que o atual)
  let equipou=false;
  if(r.ehEquipavel(item)){
    const slot=r.slotDoItem(item);
    const atual=r.itemPorId(u.equipado[slot]);
    if(r.poderItem(item)>r.poderItem(atual)){ u.equipado[slot]=item.id; equipou=true; }
  }
  r.save(id,u);
  const poder=item.tipo==='consumivel'?`🧪 ${r.descricaoItem(item)}\nUsa com $usar ${item.id}`:`⚔️ Dano: ${r.danoTotal(u)} • 🛡️ Defesa: ${r.defesaTotal(u)}`;
  await responder(sock,msg.key.remoteJid,msg,`✅ Você comprou ${item.emoji} *${item.nome}* por ${item.preco} moedas!${equipou?'\n🎽 Já equipei pra você!':''}\n${poder}\n💰 Saldo: ${u.moedas} moedas`);
 } };
