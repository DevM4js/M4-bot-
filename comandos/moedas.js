// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $saldo/$moedas: carteira (roubável, usada nas compras) e conta
// no banco (imune a roubo), separados.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
module.exports = { name: 'moedas', aliases: ['saldo', 'carteira', 'conta', 'banco'], description: 'Seu saldo: carteira e conta no banco',
 async run(sock, msg) {
  const { u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, msg.key.remoteJid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  await responder(sock, msg.key.remoteJid, msg,
`💰 *SEU SALDO*
${vida.SEP}
👛 Carteira: *${fmt(u.moedas)} moedas* (dá pra roubar 🦹)
🏦 Conta no banco: *${fmt(u.banco||0)} moedas* (imune a roubo 🛡️)
💵 Total: *${fmt(r.saldoTotal(u))} moedas* (limite: ${fmt(r.tetoSaldo(u))})
${vida.SEP}
Guardar na conta: $depositar <valor|tudo>
Tirar pra carteira: $sacar <valor|tudo>
Compras da $loja usam a carteira.`);
 } };
