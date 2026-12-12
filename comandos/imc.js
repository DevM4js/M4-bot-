// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const novos = require('../utils/novos');

module.exports = {
  name: 'imc',
  aliases: [],
  description: 'Calcula seu IMC: $imc <peso> <altura>',
  run: novos.imc,
};
