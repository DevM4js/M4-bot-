// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const novos = require('../utils/novos');

module.exports = {
  name: 'tarot',
  aliases: ['cartas'],
  description: 'Sua carta de tarot do dia',
  run: novos.tarot,
};
