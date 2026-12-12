// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $mercador: o comprador de pedras raras. Mostra a tabela de
// preços e o que a pessoa tem; $mercador vender <minério|tudo>
// vende e paga na hora. $vender <minério> também funciona.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
function quantidades(u) {
  const cont = {};
  for (const idItem of u.inventario) if (r.minerioPorId(idItem)) cont[idItem] = (cont[idItem] || 0) + 1;
  return cont;
}
module.exports = { name: 'mercador', aliases: ['mercenario', 'venderpedra', 'venderpedras'], description: 'Mercador que compra pedras raras: $mercador vender <minério|tudo>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const cont = quantidades(u);
  const sub = (args[0] || '').toLowerCase();
  if (sub === 'vender' || sub === 'vende') {
    const resto = args.slice(1);
    let vender = {}; // id -> qtd
    if ((resto[0] || '').toLowerCase() === 'tudo') {
      vender = { ...cont };
    } else {
      const min = r.acharMinerio(resto.filter(a => !/^\d+$/.test(a)));
      if (!min) { await responder(sock, jid, msg, '🧙 Use: $mercador vender <minério> [quantidade]\nEx: $mercador vender diamante 2\nOu vende tudo de uma vez: $mercador vender tudo'); return; }
      const pedido = parseInt(resto.find(a => /^\d+$/.test(a)) || '', 10);
      const tem = cont[min.id] || 0;
      if (!tem) { await responder(sock, jid, msg, `🧙 Você não tem ${min.emoji} *${min.nome}* pra vender.\nMinera com $minerar e volta aqui! ⛏️`); return; }
      vender[min.id] = Math.min(tem, Number.isFinite(pedido) && pedido > 0 ? pedido : tem);
    }
    const ids = Object.keys(vender).filter(k => vender[k] > 0);
    if (!ids.length) { await responder(sock, jid, msg, '🧙 Você não tem nenhuma pedra pra vender 😅\nMinera com $minerar primeiro! ⛏️'); return; }
    let total = 0;
    const linhas = [];
    for (const mid of ids) {
      const min = r.minerioPorId(mid);
      let tirar = vender[mid];
      u.inventario = u.inventario.filter(x => { if (x === mid && tirar > 0) { tirar--; return false; } return true; });
      total += min.precoVenda * vender[mid];
      linhas.push(`${min.emoji} ${min.nome} x${vender[mid]} — ${fmt(min.precoVenda * vender[mid])} moedas`);
    }
    const res = r.creditar(u, total);
    r.save(id, u);
    await responder(sock, jid, msg,
`🧙 *MERCADOR* — negócio fechado! 🤝
${vida.SEP}
${linhas.join('\n')}
💰 Você recebeu *${fmt(res.creditado)} moedas*${res.perdido ? ` (de ${fmt(total)})` : ''}
💵 Saldo: ${fmt(u.moedas)} moedas${r.avisoTeto(res)}`);
    return;
  }
  const tabela = r.MINERIOS.map(m => {
    const tem = cont[m.id] || 0;
    return `${m.emoji} *${m.nome}* (${m.raridade}) — ${fmt(m.precoVenda)} moedas${tem ? ` • você tem x${tem} (vale ${fmt(m.precoVenda * tem)})` : ''}`;
  }).join('\n');
  const totalMochila = Object.entries(cont).reduce((t, [mid, q]) => t + r.minerioPorId(mid).precoVenda * q, 0);
  await responder(sock, jid, msg,
`🧙 *MERCADOR DE PEDRAS RARAS*
${vida.SEP}
"Trago moedas boas pelas suas pedras, aventureiro!"
${tabela}
${vida.SEP}
🎒 Suas pedras valem *${fmt(totalMochila)} moedas* no total
Vender: $mercador vender <minério> ou $mercador vender tudo
Minerar mais: $minerar ⛏️ (picareta na $loja picaretas)`);
 } };
