// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $encantar [item]: encanta equipamento equipado (padrão: arma)
// gastando material raro + moedas. Sobe +1, +2... até +10, cada
// nível aumenta dano/defesa. Nos níveis altos pode falhar, mas
// NUNCA destrói o item.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
module.exports = { name: 'encantar', aliases: ['encantamento'], description: 'Encantar equipamento equipado: $encantar [item]',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  let item = r.acharItem(args);
  if (!item) item = r.itemPorId(u.equipado && u.equipado.arma);
  if (!item || item.tipo === 'consumivel') {
    await responder(sock, jid, msg, '✨ Equipa uma arma/armadura primeiro ($equipar <item>) e depois usa $encantar.\nVê seus equipamentos no $equipamentos'); return;
  }
  const slot = r.slotDoItem(item);
  if (!u.equipado || u.equipado[slot] !== item.id) {
    await responder(sock, jid, msg, `✨ ${item.emoji} *${item.nome}* precisa estar equipado pra encantar.\nEquipa com $equipar ${item.id} e tenta de novo.`); return;
  }
  if (r.itemQuebrado(u, item)) {
    await responder(sock, jid, msg, `💥 ${item.emoji} *${item.nome}* tá quebrado! Repara primeiro com $reparar ${item.id}.`); return;
  }
  const custo = r.custoEncantar(u, item);
  if (custo.nivel >= r.ENCANTAMENTO_MAX) {
    await responder(sock, jid, msg, `🌌 ${item.emoji} *${item.nome}* já tá no encantamento máximo: +${r.ENCANTAMENTO_MAX}! Lendário!`); return;
  }
  const mat = r.minerioPorId(custo.material);
  const temMaterial = u.inventario.filter(x => x === custo.material).length;
  if (temMaterial < custo.qtdMaterial || u.moedas < custo.moedas) {
    await responder(sock, jid, msg,
`✨ Pra encantar ${item.emoji} *${item.nome}* pra +${custo.proximo} precisa:
🧱 ${custo.qtdMaterial}x ${mat ? mat.nome : custo.material} (você tem ${temMaterial}) — minera com $minerar ⛏️
💰 ${fmt(custo.moedas)} moedas (carteira: ${fmt(u.moedas)})
🎯 Chance de sucesso: ${Math.round(custo.chance * 100)}% (falhar não destrói o item)`);
    return;
  }
  let tirar = custo.qtdMaterial;
  u.inventario = u.inventario.filter(x => { if (x === custo.material && tirar > 0) { tirar--; return false; } return true; });
  u.moedas -= custo.moedas;
  if (!u.encantamentos || typeof u.encantamentos !== 'object') u.encantamentos = {};
  const sucesso = Math.random() < custo.chance;
  if (sucesso) u.encantamentos[item.id] = custo.proximo;
  r.save(id, u);
  if (sucesso) {
    const bonus = r.bonusEncantamento(u, item);
    const partes = [];
    if (bonus.dano) partes.push(`⚔️ +${bonus.dano} dano`);
    if (bonus.defesa) partes.push(`🛡️ +${bonus.defesa} defesa`);
    if (bonus.critico) partes.push(`💥 +${bonus.critico}% crítico`);
    if (bonus.esquiva) partes.push(`💨 +${bonus.esquiva}% esquiva`);
    if (bonus.hp) partes.push(`❤️ +${bonus.hp} HP`);
    await responder(sock, jid, msg,
`✨ *ENCANTAMENTO FUNCIONOU!* 🎉
${item.emoji} *${item.nome} +${custo.proximo}*${partes.length ? `\nBônus total do encantamento: ${partes.join(' • ')}` : ''}
📊 Poder total agora: ${r.poderTotal(u)} • 💰 Carteira: ${fmt(u.moedas)} moedas`);
  } else {
    await responder(sock, jid, msg,
`💨 O encantamento falhou dessa vez... 😅
${item.emoji} *${item.nome}* continua +${custo.nivel}, sem dano nenhum (item intacto!).
O material e as moedas foram consumidos. Tenta de novo quando tiver mais ${mat ? mat.nome : custo.material} ⛏️`);
  }
 } };
