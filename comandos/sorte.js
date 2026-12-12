// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const novos = require('../utils/novos');

module.exports = {
  name: 'sorte',
  aliases: ['numerosorte'],
  description: 'Seu número e cor da sorte de hoje',
  run: novos.sorte,
};
