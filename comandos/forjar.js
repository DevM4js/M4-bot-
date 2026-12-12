// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $forjar: forjar equipamentos com materiais minerados + moedas.
// Item forjado é melhor que o da loja no mesmo nível.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
function tem(u, id){ return u.inventario.filter(x => x === id).length; }
module.exports = { name: 'forjar', aliases: ['forja'], description: 'Forjar equipamentos com materiais minerados: $forjar <item>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const item = r.acharItem(args);
  if (!item || !r.RECEITAS_FORJA[item.id]) {
    const linhas = Object.entries(r.RECEITAS_FORJA).map(([itemId, rec]) => {
      const it = r.itemPorId(itemId);
      const mats = Object.entries(rec.materiais).map(([m, q]) => {
        const min = r.minerioPorId(m);
        return `${q}x ${min ? min.nome : m} (tem ${tem(u, m)})`;
      }).join(' + ');
      const jaTem = u.inventario.includes(itemId) ? ' ✅ já tem' : '';
      return `${it.emoji} *${it.nome}* — ${r.descricaoItem(it)} • nível ${it.nivelMin}+\n    Receita: ${mats} + ${fmt(rec.moedas)} moedas${jaTem}\n    Forjar: $forjar ${it.id}`;
    });
    await responder(sock, jid, msg,
`⚒️ *FORJA DO M4 BOT*
${vida.SEP}
💰 Carteira: ${fmt(u.moedas)} moedas • Nível RPG ${u.level}
${linhas.join('\n')}
${vida.SEP}
Material vem do $minerar ⛏️ • Equipamentos: $equipamentos`);
    return;
  }
  const rec = r.RECEITAS_FORJA[item.id];
  if (u.level < item.nivelMin) { await responder(sock, jid, msg, `🔒 *${item.nome}* pede nível RPG ${item.nivelMin} e você tá no ${u.level}.`); return; }
  if (u.inventario.includes(item.id)) { await responder(sock, jid, msg, `Você já tem ${item.emoji} *${item.nome}*! Equipa com $equipar ${item.id}`); return; }
  const faltas = Object.entries(rec.materiais).filter(([m, q]) => tem(u, m) < q)
    .map(([m, q]) => { const min = r.minerioPorId(m); return `${q - tem(u, m)}x ${min ? min.nome : m}`; });
  const custoMoedasCheck = u.inventario.includes('kitforja') ? Math.ceil(rec.moedas * 0.75) : rec.moedas;
  if (faltas.length || u.moedas < custoMoedasCheck) {
    await responder(sock, jid, msg,
`⚒️ Falta material pra forjar ${item.emoji} *${item.nome}* 😅
${faltas.length ? `🧱 Falta: ${faltas.join(', ')} — minera com $minerar ⛏️\n` : ''}${u.moedas < rec.moedas ? `💸 Você não tem dinheiro suficiente: precisa de ${fmt(custoMoedasCheck)} moedas e tem ${fmt(u.moedas)} na carteira.` : ''}`);
    return;
  }
  for (const [m, q] of Object.entries(rec.materiais)) {
    let tirar = q;
    u.inventario = u.inventario.filter(x => { if (x === m && tirar > 0) { tirar--; return false; } return true; });
  }
  const custoMoedas = u.inventario.includes('kitforja') ? Math.ceil(rec.moedas * 0.75) : rec.moedas;
  u.moedas -= custoMoedas;
  u.inventario.push(item.id);
  if (!u.durabilidade) u.durabilidade = {};
  u.durabilidade[item.id] = r.durabilidadeMax(item);
  const slot = r.slotDoItem(item);
  const atual = r.itemPorId(u.equipado[slot]);
  let equipou = false;
  if (r.poderItem(item) > r.poderItem(atual)) { u.equipado[slot] = item.id; equipou = true; }
  r.save(id, u);
  const depois = r.addXP(id, 15);
  await responder(sock, jid, msg,
`⚒️ *FORJADO!* ${item.emoji} *${item.nome}* saiu da forja brilhando! 🔥
${r.descricaoItem(item)} • ${r.textoDurabilidade(depois || u, item)}
✨ +15 XP${equipou ? '\n🎽 Já equipei pra você!' : `\nEquipa com $equipar ${item.id}`}
💰 Carteira: ${fmt(u.moedas)} moedas • Vê tudo no $equipamentos`);
 } };
