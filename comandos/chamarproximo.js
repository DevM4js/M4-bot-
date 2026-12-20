// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'chamarproximo',
  aliases: [],
  description: 'Chama o próximo da fila de espera (só ADM)',
  run: (sock, msg, args) => frente6.chamarproximo(sock, msg, args),
};
