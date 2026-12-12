// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const novos = require('../utils/novos');

module.exports = {
  name: 'feriado',
  aliases: ['feriados'],
  description: 'Próximos feriados nacionais do Brasil',
  run: novos.feriado,
};
