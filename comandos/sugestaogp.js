// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'sugestaogp',
  aliases: [],
  description: 'Manda sugestão pros ADMs: $sugestaogp <ideia>',
  run: (sock, msg, args) => frente6.sugestaogp(sock, msg, args),
};
