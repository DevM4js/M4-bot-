// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'vender',aliases:['sell'],description:'Vende um item do inventário: $vender <item>',
 async run(sock,msg,args){
  const {id,u}=r.resolverConta(msg,sock);
  if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  // Mineral/pedra rara: vende pro mercador (quantidade opcional)
  const minerio=r.acharMinerio((args||[]).filter(a=>!/^\d+$/.test(a)));
  if(minerio){
    const tem=u.inventario.filter(x=>x===minerio.id).length;
    if(!tem){ await responder(sock,msg.key.remoteJid,msg,`Você não tem ${minerio.emoji} *${minerio.nome}* pra vender.\nMinera com $minerar ⛏️`); return; }
    const pedido=parseInt((args||[]).find(a=>/^\d+$/.test(a))||'',10);
    const qtd=Math.min(tem, Number.isFinite(pedido)&&pedido>0?pedido:tem);
    let tirar=qtd;
    u.inventario=u.inventario.filter(x=>{ if(x===minerio.id&&tirar>0){ tirar--; return false; } return true; });
    const total=minerio.precoVenda*qtd;
    const res=r.creditar(u,total); r.save(id,u);
    await responder(sock,msg.key.remoteJid,msg,`🧙 Você vendeu ${minerio.emoji} *${minerio.nome}* x${qtd} pro mercador por ${res.creditado.toLocaleString('pt-BR')} moedas!\n💰 Saldo: ${u.moedas.toLocaleString('pt-BR')} moedas${r.avisoTeto(res)}`);
    return;
  }
  const item=r.acharItem(args);
  if(!item){ await responder(sock,msg.key.remoteJid,msg,'Use: $vender <item>\nEx: $vender espada ou $vender diamante 2\nVeja seus itens com $inventario • Pedras: $mercador'); return; }
  const i=u.inventario.indexOf(item.id);
  if(i<0){ await responder(sock,msg.key.remoteJid,msg,`Você não tem ${item.emoji} *${item.nome}* no inventário.`); return; }
  const valor=Math.floor(item.preco/2);
  u.inventario.splice(i,1);
  const slot=r.slotDoItem(item);
  if(u.equipado[slot]===item.id && !u.inventario.includes(item.id)) delete u.equipado[slot];
  const res=r.creditar(u,valor); r.save(id,u);
  await responder(sock,msg.key.remoteJid,msg,`💰 Você vendeu ${item.emoji} *${item.nome}* por ${res.creditado.toLocaleString('pt-BR')} moedas!\nSeu saldo: ${u.moedas.toLocaleString('pt-BR')} moedas${r.avisoTeto(res)}`);
 } };
