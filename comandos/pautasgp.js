// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'pautasgp',
  aliases: [],
  description: 'Pautas da reunião do grupo',
  run: (sock, msg, args) => frente6.pautasgp(sock, msg, args),
};
