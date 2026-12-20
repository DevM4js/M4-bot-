// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'definemeta',
  aliases: [],
  description: 'Define a meta do grupo: $definemeta <número> | <título> (só ADM)',
  run: (sock, msg, args) => frente6.definemeta(sock, msg, args),
};
