// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Loja RPG por categoria: $loja, $loja armas, $loja pocoes...
const { responder } = require('../utils/header');
const r = require('../utils/rpg');
const CATEGORIAS = [
  ['armas', '⚔️ *ARMAS*', ['arma']],
  ['armaduras', '🥋 *ARMADURAS*', ['armadura']],
  ['escudos', '🛡️ *ESCUDOS*', ['escudo']],
  ['acessorios', '💍 *ACESSÓRIOS* (anel, amuleto, capa, botas, elmo)', ['acessorio']],
  ['pocoes', '🧪 *POÇÕES E CONSUMÍVEIS* (usar com $usar)', ['consumivel']],
  ['picaretas', '⛏️ *PICARETAS* (pra $minerar pedras raras)', ['picareta']],
  ['ferramentas', '🧰 *FERRAMENTAS E UTILIDADES* (vara, lanterna, cofre, kit de forja)', ['ferramenta','utilidade']],
];
module.exports={name:'loja',aliases:['lojarpg','lojaarmas'],description:'Loja RPG: armas, armaduras, acessórios, poções e picaretas',
 async run(sock,msg,args){
  const {u}=r.resolverConta(msg,sock);
  const filtro=(args[0]||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const cats=filtro?CATEGORIAS.filter(c=>c[0].startsWith(filtro)||filtro.startsWith(c[0].slice(0,4))):CATEGORIAS;
  const linha=(item,i)=>`${i+1}. ${item.emoji} *${item.nome}*${item.raro?' 🌌':''} — ${item.preco.toLocaleString('pt-BR')} moedas\n    ${r.descricaoItem(item)} • nível ${item.nivelMin}+`;
  const secoes=(cats.length?cats:CATEGORIAS).map(([,titulo,tipos])=>
    `${titulo}\n`+r.ITENS.map((item,i)=>({item,i})).filter(x=>tipos.includes(x.item.tipo)).map(x=>linha(x.item,x.i)).join('\n')
  ).join('\n\n━━━━━━━━━━━━━━━\n\n');
  await responder(sock,msg.key.remoteJid,msg,
`╭━━━⊱ 🛒 *LOJA M4 BOT* ⊱━━━╮\n│ Equipamentos, ferramentas e poções\n╰━━━━━━━━━━━━━━━━━━━━╯
${u?`💰 Seu saldo: *${u.moedas.toLocaleString('pt-BR')} moedas* • Nível RPG ${u.level}`:'Cria sua conta com $criarconta pra comprar!'}

${secoes}

━━━━━━━━━━━━━━━

Comprar: $comprar <nome ou número>
Equipar: $equipar <item> • Usar poção: $usar <item>
Seus itens: $inventario • Só uma parte: $loja pocoes
⛏️ Minerar: $loja picaretas • Vender pedras: $mercador • Reparar: $reparar`);
 } };
