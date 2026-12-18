// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
const SEP = '━━━━━━━━━━━━━━━';
module.exports = { name: 'regar', aliases: [], description: 'Rega a plantação: adianta 10min e pode render mais',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '💧 *SEM CONTA AINDA*\n' + SEP + '\nCria sua conta do RPG primeiro com *$criarconta* e volta aqui! ⚔️'); return; }
  if (!u.plantacao) { await responder(sock, jid, msg, '💧 *NADA PRA REGAR*\n' + SEP + '\nVocê não tem plantação crescendo. Planta com *$plantar* (precisa de fazenda) 🌱'); return; }
  if (Date.now() >= u.plantacao.prontaEm) { await responder(sock, jid, msg, '🌾 Sua plantação já tá pronta! Colhe com *$colher* 🎉'); return; }
  if (!u.cooldowns || typeof u.cooldowns !== 'object') u.cooldowns = {};
  const falta = 10 * 60000 - (Date.now() - (u.cooldowns.regar || 0));
  if (falta > 0) { await responder(sock, jid, msg, '⏳ A terra ainda tá molhada! Aguarde *' + missoes.tempoRestante(falta) + '* pra regar de novo 💧'); return; }
  u.cooldowns.regar = Date.now();
  u.plantacao.prontaEm = Math.max(Date.now(), u.plantacao.prontaEm - 10 * 60000);
  const bonus = Math.random() < 0.4 ? 1 + Math.floor(Math.random() * 2) : 0;
  if (bonus) u.plantacao.quantidade = (u.plantacao.quantidade || 0) + bonus;
  r.save(id, u); r.addXP(id, 3);
  const resta = u.plantacao.prontaEm - Date.now();
  await responder(sock, jid, msg, '💧 *PLANTAÇÃO REGADA!*\n' + SEP + '\n🌱 A colheita adiantou *10 minutos*' + (bonus ? ' e as plantas cresceram mais: *+' + bonus + ' na colheita*' : '') + '!\n⏳ ' + (resta > 0 ? 'Faltam *' + missoes.tempoRestante(resta) + '* pra colher com *$colher*' : 'Já ficou pronta! Colhe com *$colher* 🌾'));
 } };
