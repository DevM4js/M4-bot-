// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'palpitesfut',
  aliases: [],
  description: 'Palpites registrados no bolão',
  run: (sock, msg, args) => frente6.palpitesfut(sock, msg, args),
};
