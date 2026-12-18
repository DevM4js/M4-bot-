// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $logaritmo <numero> [base]: log na base 10, 2, e ou outra.
const { responder } = require('../utils/header');
module.exports = { name: 'logaritmo', aliases: ['log'], description: 'Logaritmo: $logaritmo 1000 ou $logaritmo 8 2',
 async run(sock, msg, args) {
  const n = parseFloat(String(args[0] || '').replace(',', '.'));
  const baseTxt = String(args[1] || '10').toLowerCase();
  const base = baseTxt === 'e' ? Math.E : parseFloat(baseTxt.replace(',', '.'));
  if (!(n > 0) || !(base > 0) || base === 1) { await responder(sock, msg.key.remoteJid, msg, '🧮 *LOGARITMO*\n━━━━━━━━━━━━━━━\nUse: $logaritmo <número> [base]\nEx: $logaritmo 1000 (base 10)\nEx: $logaritmo 8 2\nEx: $logaritmo 20 e (log natural)'); return; }
  const resultado = Math.log(n) / Math.log(base);
  const fmt = (x) => Number(x.toFixed(6)).toString().replace('.', ',');
  await responder(sock, msg.key.remoteJid, msg, `🧮 *LOGARITMO*\n━━━━━━━━━━━━━━━\nlog${baseTxt === 'e' ? 'ₑ (ln)' : ' base ' + fmt(base)} de ${fmt(n)} = *${fmt(resultado)}*\n\nOu seja: ${baseTxt === 'e' ? 'e' : fmt(base)}^${fmt(resultado)} = ${fmt(n)} ✅`);
 } };
