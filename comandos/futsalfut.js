// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'futsalfut',
  aliases: [],
  description: 'Diferenças entre futsal e futebol de campo',
  run: (sock, msg, args) => frente6.futsalfut(sock, msg, args),
};
