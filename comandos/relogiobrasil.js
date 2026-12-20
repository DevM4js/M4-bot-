// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'relogiobrasil',
  aliases: [],
  description: 'Hora agora nos 4 fusos do Brasil',
  run: (sock, msg, args) => frente6.relogiobrasil(sock, msg, args),
};
