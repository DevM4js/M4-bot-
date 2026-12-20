// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'limparpautas',
  aliases: [],
  description: 'Limpa as pautas de reunião (só ADM)',
  run: (sock, msg, args) => frente6.limparpautas(sock, msg, args),
};
