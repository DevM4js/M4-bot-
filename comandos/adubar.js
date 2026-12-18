// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r = require('../utils/rpg');
const SEP = '━━━━━━━━━━━━━━━';
const CUSTO = 80;
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
module.exports = { name: 'adubar', aliases: [], description: 'Aduba a plantação (80 moedas): +30% na colheita',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '🧑‍🌾 *SEM CONTA AINDA*\n' + SEP + '\nCria sua conta do RPG primeiro com *$criarconta* e volta aqui! ⚔️'); return; }
  if (!u.plantacao) { await responder(sock, jid, msg, '🧑‍🌾 *NADA PRA ADUBAR*\n' + SEP + '\nVocê não tem plantação crescendo. Planta com *$plantar* primeiro 🌱'); return; }
  if (u.plantacao.adubada) { await responder(sock, jid, msg, '🧑‍🌾 Essa plantação já foi adubada! Adubo demais queima a raiz 😅 Colhe com *$colher* quando ficar pronta.'); return; }
  if (u.moedas < CUSTO) { await responder(sock, jid, msg, '🧑‍🌾 O adubo custa *' + fmt(CUSTO) + ' moedas* e você tem ' + fmt(u.moedas) + ' 💸'); return; }
  const antes = u.plantacao.quantidade || 0;
  const depois = Math.max(antes + 1, Math.ceil(antes * 1.3));
  u.moedas -= CUSTO;
  u.plantacao.quantidade = depois;
  u.plantacao.adubada = true;
  if (!Array.isArray(u.extrato)) u.extrato = [];
  u.extrato.unshift({ data: new Date().toLocaleDateString('pt-BR'), txt: '🧑‍🌾 Adubo -' + fmt(CUSTO) });
  u.extrato = u.extrato.slice(0, 30);
  r.save(id, u); r.addXP(id, 3);
  await responder(sock, jid, msg, '🧑‍🌾 *PLANTAÇÃO ADUBADA!*\n' + SEP + '\n🌱 Colheita prevista: *' + antes + ' → ' + depois + '* (+30%)\n🧾 Custo: -' + fmt(CUSTO) + ' moedas\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*\n🌾 Colhe com *$colher* quando ficar pronta!');
 } };
