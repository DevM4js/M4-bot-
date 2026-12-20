// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'quantosdias',
  aliases: [],
  description: 'Dias entre duas datas: $quantosdias <data1> <data2>',
  run: (sock, msg, args) => frente6.quantosdias(sock, msg, args),
};
