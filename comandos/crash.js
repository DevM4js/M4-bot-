// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $crash <valor> <multiplicador>: foguete de aposta do RPG.

const { responder } = require('../utils/header');
const rpg = require('../utils/rpg');
function fmt(n) { return Number(n || 0).toLocaleString('pt-BR'); }
async function preparar(sock, msg, valor) {
  const jid = msg.key.remoteJid;
  if (!(valor >= 10 && valor <= 10000)) {
    await responder(sock, jid, msg, '🎰 Aposta entre *10* e *10.000* moedas da carteira.');
    return null;
  }
  const { id, u } = rpg.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '⚔️ Cria sua conta do RPG primeiro com *$criarconta* e volta pra apostar!'); return null; }
  if ((u.moedas || 0) < valor) { await responder(sock, jid, msg, `💸 Você só tem *${fmt(u.moedas)}* moedas na carteira. Deposita menos ou saca do banco com $sacar.`); return null; }
  return { id, u };
}

module.exports = { name: 'crash', aliases: ['crashaposta','apostacrash'], description: 'Crash de aposta: $crash <valor> <multiplicador>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const valor = parseInt(args[0]);
  const alvo = parseFloat(String(args[1] || '').replace(',', '.'));
  if (!valor || !(alvo >= 1.1 && alvo <= 20)) { await responder(sock, jid, msg, '🚀 *CRASH*\n━━━━━━━━━━━━━━━\nUse: $crash <valor> <multiplicador>\nEx: $crash 100 2\n\nO foguete sobe e pode explodir a qualquer momento. Se passar do seu multiplicador, você ganha valor x multiplicador!'); return; }
  const conta = await preparar(sock, msg, valor);
  if (!conta) return;
  const { id, u } = conta;
  u.moedas -= valor;
  // Distribuicao classica do crash: 3% explode em 1.00x na hora.
  let ponto;
  if (Math.random() < 0.03) ponto = 1.0;
  else ponto = Math.max(1.0, Math.floor((0.97 / (1 - Math.random())) * 100) / 100);
  const fmtX = (x) => x.toFixed(2).replace('.', ',') + 'x';
  if (ponto >= alvo) {
    const premio = Math.floor(valor * alvo);
    const res = rpg.creditar(u, premio);
    rpg.save(id, u);
    await responder(sock, jid, msg, `🚀 *CRASH*\n━━━━━━━━━━━━━━━\nO foguete subiu até *${fmtX(ponto)}* e você saiu em *${fmtX(alvo)}*! 🎉\n💰 Prêmio: *${fmt(res.creditado)}* moedas\n👛 Carteira: *${fmt(u.moedas)}* moedas`);
  } else {
    rpg.save(id, u);
    await responder(sock, jid, msg, `🚀 *CRASH*\n━━━━━━━━━━━━━━━\n💥 O foguete explodiu em *${fmtX(ponto)}*, antes do seu *${fmtX(alvo)}*!\nVocê perdeu *${fmt(valor)}* moedas.\n👛 Carteira: *${fmt(u.moedas)}* moedas`);
  }
 } };
