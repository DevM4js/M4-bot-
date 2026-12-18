// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $mines <valor> <casas>: campo minado de aposta do RPG.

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

module.exports = { name: 'mines', aliases: ['minesaposta','apostamines'], description: 'Mines de aposta: $mines <valor> <casas 1-10>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const valor = parseInt(args[0]);
  const casas = Math.min(10, Math.max(1, parseInt(args[1]) || 3));
  if (!valor) { await responder(sock, jid, msg, '💣 *MINES*\n━━━━━━━━━━━━━━━\nUse: $mines <valor> <casas>\nEx: $mines 100 5\n\nVocê abre casas uma a uma: cada casa segura aumenta o prêmio, mas tem bomba escondida! Quanto mais casas, maior o prêmio e o risco.'); return; }
  const conta = await preparar(sock, msg, valor);
  if (!conta) return;
  const { id, u } = conta;
  u.moedas -= valor;
  // 25 casas, 3 bombas: chance de sobreviver cai a cada casa aberta.
  let multiplicador = 1;
  let abertas = 0;
  let explodiu = false;
  for (let i = 0; i < casas; i++) {
    const restantes = 25 - i;
    const chanceSegura = (restantes - 3) / restantes;
    if (Math.random() > chanceSegura) { explodiu = true; break; }
    abertas++;
    multiplicador *= (1 / chanceSegura) * 0.97;
  }
  if (explodiu) {
    rpg.save(id, u);
    await responder(sock, jid, msg, `💣 *MINES*\n━━━━━━━━━━━━━━━\n${'💎'.repeat(abertas)}💥\nExplodiu na casa ${abertas + 1}! Você perdeu *${fmt(valor)}* moedas.\n👛 Carteira: *${fmt(u.moedas)}* moedas`);
  } else {
    const premio = Math.floor(valor * multiplicador);
    const res = rpg.creditar(u, premio);
    rpg.save(id, u);
    await responder(sock, jid, msg, `💣 *MINES*\n━━━━━━━━━━━━━━━\n${'💎'.repeat(abertas)}\n🎉 Você abriu *${abertas} casa(s)* sem explodir!\nMultiplicador: *${multiplicador.toFixed(2).replace('.', ',')}x*\n💰 Prêmio: *${fmt(res.creditado)}* moedas\n👛 Carteira: *${fmt(u.moedas)}* moedas`);
  }
 } };
