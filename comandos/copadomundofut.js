// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'copadomundofut',
  aliases: [],
  description: 'Campeões da Copa do Mundo até 2022',
  run: (sock, msg, args) => frente6.copadomundofut(sock, msg, args),
};
