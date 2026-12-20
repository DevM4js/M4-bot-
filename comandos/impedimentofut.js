// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'impedimentofut',
  aliases: [],
  description: 'Regra do impedimento explicada',
  run: (sock, msg, args) => frente6.impedimentofut(sock, msg, args),
};
