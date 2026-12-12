// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $reparar <item>: conserta arma/armadura/picareta gastando o
// material do item (espada de diamante pede diamantes, de ferro
// pede ferro...). Sem material, paga moedas (mais caro). Sem
// nenhum dos dois, avisa exatamente o que falta.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
module.exports = { name: 'reparar', aliases: ['consertar', 'reparo'], description: 'Reparar arma/armadura/picareta: $reparar <item>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const gastados = [...new Set(u.inventario)].map(r.itemPorId)
    .filter(i => i && r.durabilidadeMax(i) > 0 && r.durabilidadeAtual(u, i) < r.durabilidadeMax(i));
  const item = r.acharItem(args);
  if (!item) {
    if (!gastados.length) { await responder(sock, jid, msg, '🔧 Seus itens tão novinhos, nada pra reparar! ✨\nQuando a arma ou a picareta gastar, usa $reparar <item>.'); return; }
    const linhas = gastados.map(i => {
      const c = r.custoReparo(u, i);
      const mat = r.minerioPorId(c.material);
      return `${i.emoji} *${i.nome}* — ${r.textoDurabilidade(u, i)}\n    Reparo: ${c.qtdMaterial}x ${mat ? mat.nome : c.material} ou ${fmt(c.moedas)} moedas → $reparar ${i.id}`;
    });
    await responder(sock, jid, msg, `🔧 *OFICINA DE REPARO*\n${vida.SEP}\n${linhas.join('\n')}\n${vida.SEP}\nMaterial vem do $minerar; sem material, o reparo sai em moedas.`);
    return;
  }
  if (item.tipo === 'consumivel' || !r.durabilidadeMax(item)) {
    await responder(sock, jid, msg, `🔧 ${item.emoji} *${item.nome}* não tem durabilidade pra reparar.`); return;
  }
  if (!u.inventario.includes(item.id)) {
    await responder(sock, jid, msg, `Você não tem ${item.emoji} *${item.nome}* no inventário.\nCompra na $loja por ${fmt(item.preco)} moedas!`); return;
  }
  const custo = r.custoReparo(u, item);
  if (custo.falta <= 0) { await responder(sock, jid, msg, `✨ ${item.emoji} *${item.nome}* já tá com a durabilidade cheia (${custo.max}/${custo.max})!`); return; }
  const mat = r.minerioPorId(custo.material);
  const temMaterial = u.inventario.filter(x => x === custo.material).length;
  if (!u.durabilidade || typeof u.durabilidade !== 'object') u.durabilidade = {};
  if (temMaterial >= custo.qtdMaterial) {
    let tirar = custo.qtdMaterial;
    u.inventario = u.inventario.filter(x => { if (x === custo.material && tirar > 0) { tirar--; return false; } return true; });
    u.durabilidade[item.id] = custo.max;
    r.save(id, u);
    await responder(sock, jid, msg,
`🔧 *REPARADO!* ${item.emoji} *${item.nome}* novinha de novo!
🧱 Gastou ${custo.qtdMaterial}x ${mat ? mat.nome : custo.material} • durabilidade ${custo.max}/${custo.max}
Bora lutar/minerar! ⚔️⛏️`);
    return;
  }
  if (u.moedas >= custo.moedas) {
    u.moedas -= custo.moedas;
    u.durabilidade[item.id] = custo.max;
    r.save(id, u);
    await responder(sock, jid, msg,
`🔧 *REPARADO!* ${item.emoji} *${item.nome}* novinha de novo!
💰 Você não tinha ${custo.qtdMaterial}x ${mat ? mat.nome : custo.material}, então pagou ${fmt(custo.moedas)} moedas (saldo: ${fmt(u.moedas)})
Durabilidade ${custo.max}/${custo.max} • Bora lutar/minerar! ⚔️⛏️`);
    return;
  }
  await responder(sock, jid, msg,
`🔧 Não deu pra reparar ${item.emoji} *${item.nome}* 😅
${vida.SEP}
Precisa de *${custo.qtdMaterial}x ${mat ? mat.nome : custo.material}* (você tem ${temMaterial}) — minera com $minerar ⛏️
Ou *${fmt(custo.moedas)} moedas* (você tem ${fmt(u.moedas)}) — ganha com $trabalhar, $boss ou vendendo pedras no $mercador 🧙`);
 } };
