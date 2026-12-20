// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'plantaogp',
  aliases: [],
  description: 'Escala de plantão do grupo',
  run: (sock, msg, args) => frente6.plantaogp(sock, msg, args),
};
