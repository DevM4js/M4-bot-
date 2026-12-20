// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'pomodoro',
  aliases: [],
  description: 'Pomodoro de foco 25/5: $pomodoro [ciclos 1-4]',
  run: (sock, msg, args) => frente6.pomodoro(sock, msg, args),
};
