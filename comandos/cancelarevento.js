// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'cancelarevento',
  aliases: [],
  description: 'Cancela um evento: $cancelarevento <número> (só ADM)',
  run: (sock, msg, args) => frente6.cancelarevento(sock, msg, args),
};
