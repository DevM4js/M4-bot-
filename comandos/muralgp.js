// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'muralgp',
  aliases: [],
  description: 'Mural de recados do grupo',
  run: (sock, msg, args) => frente6.muralgp(sock, msg, args),
};
