// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'saidasfut',
  aliases: [],
  description: 'Lateral, escanteio e tiro de meta explicados',
  run: (sock, msg, args) => frente6.saidasfut(sock, msg, args),
};
