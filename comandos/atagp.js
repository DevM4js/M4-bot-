// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'atagp',
  aliases: [],
  description: 'Ata registrada do grupo',
  run: (sock, msg, args) => frente6.atagp(sock, msg, args),
};
