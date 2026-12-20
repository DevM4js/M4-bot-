// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'ativoshoje',
  aliases: [],
  description: 'Quantas pessoas falaram hoje no grupo',
  run: (sock, msg, args) => frente6.ativoshoje(sock, msg, args),
};
