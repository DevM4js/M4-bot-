// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'selecaobrasilfut',
  aliases: [],
  description: 'Títulos e feitos da seleção brasileira',
  run: (sock, msg, args) => frente6.selecaobrasilfut(sock, msg, args),
};
