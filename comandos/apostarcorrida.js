// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const novos3 = require('../utils/novos3');

module.exports = {
  name: 'apostarcorrida',
  aliases: ['corrida'],
  description: 'Corrida de cavalos: $apostarcorrida <valor> <1-5>',
  run: novos3.apostarcorrida,
};
