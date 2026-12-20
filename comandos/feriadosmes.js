// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'feriadosmes',
  aliases: [],
  description: 'Feriados nacionais do mês: $feriadosmes [mês] [ano]',
  run: (sock, msg, args) => frente6.feriadosmes(sock, msg, args),
};
