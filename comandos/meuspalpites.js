// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'meuspalpites',
  aliases: [],
  description: 'Seu histórico de palpites no bolão',
  run: (sock, msg, args) => frente6.meuspalpites(sock, msg, args),
};
