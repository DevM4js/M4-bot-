// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'responderticket',
  aliases: [],
  description: 'Responde um ticket: $responderticket <número> <resposta> (só ADM)',
  run: (sock, msg, args) => frente6.responderticket(sock, msg, args),
};
