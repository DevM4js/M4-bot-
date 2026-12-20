// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'melembra',
  aliases: [],
  description: 'Lembrete pessoal com timer: $melembra <tempo> <o quê>',
  run: (sock, msg, args) => frente6.melembra(sock, msg, args),
};
