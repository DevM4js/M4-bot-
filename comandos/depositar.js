// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const { parseValor } = require('../utils/donoRpg');
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
module.exports = { name: 'depositar', aliases: ['deposit'], description: 'Guardar moedas da carteira na conta (imune a roubo): $depositar <valor|tudo>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const arg = (args[0] || '').toLowerCase();
  const disponivel = u.moedas || 0;
  const q = (arg === 'tudo' || arg === 'all') ? disponivel : parseValor(args, null);
  if (!q || q <= 0) { await responder(sock, jid, msg, 'Use: $depositar <valor> ou $depositar tudo\nEx: $depositar 500'); return; }
  if (q > disponivel) { await responder(sock, jid, msg, `💸 Você não tem dinheiro suficiente aí: são só ${fmt(disponivel)} moedas.`); return; }
  u.moedas -= q; u.banco = (u.banco || 0) + q; r.save(id, u);
  await responder(sock, jid, msg, `🏦 Você guardou na conta *${fmt(q)} moedas*!\n👛 Carteira: ${fmt(u.moedas)} • 🏦 Conta: ${fmt(u.banco||0)}`);
 } };
