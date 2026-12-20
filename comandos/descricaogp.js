// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'descricaogp',
  aliases: [],
  description: 'Mostra a descrição do grupo',
  run: (sock, msg, args) => frente6.descricaogp(sock, msg, args),
};
