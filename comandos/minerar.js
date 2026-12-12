// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $minerar: minera com a picareta equipada (compra na $loja
// picaretas). Picareta melhor = mais chance de pedra rara.
// Minérios vão pro inventário e o $mercador compra. A picareta
// gasta durabilidade e pode quebrar (repara com $reparar).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
const COOLDOWN_MS = 5 * 60 * 1000;
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
// Tabela de queda por poder da picareta: [minerio, peso base]
// O peso dos raros cresce com o poder.
function sortearMinerio(poder) {
  const tabela = [
    ['pedra', 34], ['carvao', 26], ['ferro', 20 + poder * 2],
    ['ouro', 6 + poder * 2.2], ['esmeralda', 1.5 + poder * 0.9],
    ['diamante', 0.4 + poder * 0.45], ['cristalinfinito', poder >= 5 ? 0.15 + poder * 0.08 : 0],
  ];
  const total = tabela.reduce((t, x) => t + x[1], 0);
  let sorte = Math.random() * total;
  for (const [id, peso] of tabela) { sorte -= peso; if (sorte <= 0) return id; }
  return 'pedra';
}
module.exports = { name: 'minerar', aliases: ['mine'], description: 'Minerar pedras e minérios com a picareta (espera 5 min)',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  // Picareta: usa a equipada; se tiver no inventário sem equipar,
  // equipa a melhor sozinho; sem nenhuma, manda comprar.
  let picareta = r.itemPorId(u.equipado && u.equipado.picareta);
  if (!picareta || !u.inventario.includes(picareta.id)) {
    const candidatas = u.inventario.map(r.itemPorId).filter(i => i && i.tipo === 'picareta' && !r.itemQuebrado(u, i))
      .sort((a, b) => r.poderItem(b) - r.poderItem(a));
    if (candidatas.length) { picareta = candidatas[0]; u.equipado.picareta = picareta.id; }
  }
  if (!picareta) {
    await responder(sock, jid, msg, '⛏️ Você não tem picareta!\nCompra uma na $loja picaretas (a de madeira custa só 50 moedas) e volta pra minerar 💎'); return;
  }
  if (r.itemQuebrado(u, picareta)) {
    await responder(sock, jid, msg, `💥 Sua *${picareta.nome}* tá quebrada!\nRepara com $reparar ${picareta.id} ou compra outra na $loja picaretas.`); return;
  }
  const agora = Date.now();
  const falta = COOLDOWN_MS - (agora - (u.ultimoMinerar || 0));
  if (falta > 0) { await responder(sock, jid, msg, `⏳ Aguarde ${missoes.tempoRestante(falta)} para minerar novamente`); return; }
  u.ultimoMinerar = agora;
  // Quantidade de achados cresce com o poder da picareta
  const achados = {};
  const qtd = 2 + Math.floor(Math.random() * 2) + (picareta.poder >= 4 ? 1 : 0) + (picareta.poder >= 7 ? 1 : 0);
  for (let i = 0; i < qtd; i++) {
    const lanterna = r.itemPorId(u.equipado && u.equipado.lanterna);
    const bonusLanterna = lanterna && u.inventario.includes(lanterna.id) && !r.itemQuebrado(u, lanterna) ? lanterna.poder : 0;
    const m = sortearMinerio(picareta.poder + bonusLanterna);
    achados[m] = (achados[m] || 0) + 1;
    u.inventario.push(m);
  }
  const moedas = 5 + Math.floor(Math.random() * 16);
  const res = r.creditar(u, moedas);
  const quebrados = r.gastarDurabilidade(u, ['picareta'], 1).concat(r.gastarDurabilidade(u, ['lanterna'], 1));
  const skill = r.ganharHabilidade(u, 'mining', 10);
  missoes.registrar(u, 'minerar', qtd);
  r.save(id, u);
  const depois = r.addXP(id, 10);
  const linhas = Object.entries(achados).map(([m, q]) => {
    const min = r.minerioPorId(m);
    return `${min.emoji} *${min.nome}* x${q} (${min.raridade} • vale ${fmt(min.precoVenda * q)} no mercador)`;
  });
  const raro = Object.keys(achados).some(m => ['diamante', 'cristalinfinito', 'esmeralda'].includes(m));
  await responder(sock, jid, msg,
`⛏️ *MINERAÇÃO* ${raro ? '💎 ACHOU COISA RARA!' : ''}
${vida.SEP}
${picareta.emoji} ${picareta.nome} • ${r.textoDurabilidade(depois || u, picareta)}
${linhas.join('\n')}
💰 +${fmt(res.creditado)} moedas • ✨ +10 XP${depois && depois.subiu ? `\n🎉 SUBIU PRO NÍVEL RPG ${depois.level}!` : ''}${r.avisoTeto(res)}${r.avisoQuebrados(quebrados)}
⛏️ Mining nível ${skill.nivel}${skill.subiu ? ' (subiu! 🎉)' : ''}\nVende as pedras pro $mercador ou repara itens com elas ($reparar)`);
 } };
