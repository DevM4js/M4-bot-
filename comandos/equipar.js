// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $equipar <nome>: equipa exatamente o item nomeado (nome completo
// ou parcial, ex.: $equipar bota de ouro), trocando o anterior
// daquele slot. Se o nome bater com mais de um item do inventário,
// lista as opções pra pessoa escolher sem ambiguidade.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const ROTULO_SLOT = { arma: '🗡️ Arma', armadura: '🛡️ Armadura', escudo: '🛡️ Escudo', elmo: '⛑️ Capacete', botas: '👢 Botas', anel: '💍 Anel', amuleto: '📿 Amuleto', capa: '🦇 Capa', picareta: '⛏️ Picareta' };
function normalizar(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean)
    .map(t => t.length > 3 && t.endsWith('s') ? t.slice(0, -1) : t).join(' ');
}
module.exports = { name: 'equipar', aliases: ['equip'], description: 'Equipar item pelo nome: $equipar <nome do item>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const busca = normalizar((args || []).join(' '));
  if (!busca) { await responder(sock, jid, msg, '🎽 Use: $equipar <nome do item>\nEx: $equipar bota de ouro, $equipar katana, $equipar armadura de placas\nSeus itens: $inventario • Equipados: $equipamentos'); return; }
  // Candidatos: itens equipáveis do inventário que batem com o nome
  const meus = [...new Set(u.inventario)].map(r.itemPorId).filter(i => i && i.tipo !== 'consumivel');
  const exatos = meus.filter(i => normalizar(i.nome) === busca || i.id === busca.replace(/ /g, ''));
  const parciais = meus.filter(i => {
    const nome = normalizar(i.nome);
    return nome.includes(busca) || busca.split(' ').every(t => nome.split(' ').includes(t));
  });
  const candidatos = exatos.length ? exatos : parciais;
  if (!candidatos.length) {
    const catalogo = r.acharItem(args);
    await responder(sock, jid, msg, catalogo
      ? `Você não tem ${catalogo.emoji} *${catalogo.nome}* ainda.\nCompra na $loja por ${catalogo.preco.toLocaleString('pt-BR')} moedas${catalogo.forjado ? ' ou forja com $forjar ' + catalogo.id : ''}!`
      : '🎽 Não achei esse item no seu inventário 😅\nConfere o nome com $inventario e tenta de novo.');
    return;
  }
  if (candidatos.length > 1) {
    const linhas = candidatos.map(i => `${i.emoji} *${i.nome}* — ${r.descricaoItem(i)} • ${r.textoDurabilidade(u, i)}\n    Equipar: $equipar ${i.nome.toLowerCase()}`);
    await responder(sock, jid, msg, `🎽 Achei mais de um item parecido com "${(args || []).join(' ')}":\n${vida.SEP}\n${linhas.join('\n')}\n${vida.SEP}\nManda o nome completo pra equipar o certo!`);
    return;
  }
  const item = candidatos[0];
  const slot = r.slotDoItem(item);
  const anterior = r.itemPorId(u.equipado && u.equipado[slot]);
  u.equipado[slot] = item.id;
  r.save(id, u);
  const enc = r.nivelEncantamento(u, item);
  await responder(sock, jid, msg,
`🎽 *EQUIPADO!*
${vida.SEP}
${ROTULO_SLOT[slot] || slot}: ${anterior && anterior.id !== item.id ? `${anterior.emoji} ${anterior.nome} ➡️ ` : ''}${item.emoji} *${item.nome}*${enc ? ` ✨ +${enc}` : ''}
${r.descricaoItem(item)} • ${r.textoDurabilidade(u, item)}${r.itemQuebrado(u, item) ? `\n💥 Mas tá QUEBRADO e não funciona! Repara com $reparar ${item.id}` : ''}
⚔️ Dano total: ${r.danoTotal(u)} • 🛡️ Defesa total: ${r.defesaTotal(u)} • ✨ Poder total: ${r.poderTotal(u)}
Vê tudo no $equipamentos`);
 } };
