// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'removertermo',
  aliases: [],
  description: 'Remove termo do glossário: $removertermo <termo> (só ADM)',
  run: (sock, msg, args) => frente6.removertermo(sock, msg, args),
};
