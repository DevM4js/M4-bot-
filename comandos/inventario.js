// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'inventario',aliases:['mochila','inv'],description:'Seus itens do RPG',
 async run(sock,msg){
  const {u}=r.resolverConta(msg,sock);
  if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const equipados=new Set(Object.values(u.equipado||{}));
  const contagem={};
  for(const idItem of u.inventario) contagem[idItem]=(contagem[idItem]||0)+1;
  const linhas=Object.entries(contagem).map(([idItem,qtd])=>{
    const item=r.itemPorId(idItem);
    const minerio=r.minerioPorId(idItem);
    if(!item && minerio) return `${minerio.emoji} *${minerio.nome}* x${qtd} (${minerio.raridade} • vende por ${minerio.precoVenda*qtd} no $mercador)`;
    if(!item) return `• ${idItem}${qtd>1?` x${qtd}`:''}`;
    const poder=r.descricaoItem(item);
    const dur=r.durabilidadeMax(item)?` • ${r.textoDurabilidade(u,item)}`:'';
    return `${item.emoji} *${item.nome}*${qtd>1?` x${qtd}`:''} (${poder}${dur})${equipados.has(idItem)?' ✅ equipado':''}`;
  });
  await responder(sock,msg.key.remoteJid,msg,
`🎒 *SEU INVENTÁRIO*
💰 ${u.moedas} moedas • ❤️ ${u.vida}/${r.vidaMax(u)} HP
⚔️ Dano: ${r.danoTotal(u)} • 🛡️ Defesa: ${r.defesaTotal(u)}

${linhas.length?linhas.join('\n'):'Vazio por enquanto 😅\nCompra armas e armaduras na $loja!'}

Equipar: $equipar <item> • Usar: $usar <item>\n⛏️ Minerar: $minerar • 🧙 Vender pedras: $mercador • 🔧 Reparar: $reparar`);
 } };
