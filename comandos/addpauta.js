// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'addpauta',
  aliases: [],
  description: 'Sugere pauta de reunião: $addpauta <assunto>',
  run: (sock, msg, args) => frente6.addpauta(sock, msg, args),
};
