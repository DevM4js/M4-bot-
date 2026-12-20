// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'linksgp',
  aliases: [],
  description: 'Links úteis cadastrados do grupo',
  run: (sock, msg, args) => frente6.linksgp(sock, msg, args),
};
