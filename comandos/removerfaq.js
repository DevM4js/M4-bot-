// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'removerfaq',
  aliases: [],
  description: 'Remove pergunta do FAQ: $removerfaq <número> (só ADM)',
  run: (sock, msg, args) => frente6.removerfaq(sock, msg, args),
};
