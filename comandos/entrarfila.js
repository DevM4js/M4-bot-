// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'entrarfila',
  aliases: [],
  description: 'Entra na fila de espera: $entrarfila [motivo]',
  run: (sock, msg, args) => frente6.entrarfila(sock, msg, args),
};
