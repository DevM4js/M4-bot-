// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const novos3 = require('../utils/novos3');

module.exports = {
  name: 'marcarinativos',
  aliases: ['inativos'],
  description: 'Marca quem não fala há X dias: $marcarinativos [dias] (ADM)',
  run: novos3.marcarinativos,
};
