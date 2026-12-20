// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'raridadeselenco',
  aliases: [],
  description: 'Raridades e valor estimado do seu elenco',
  run: (sock, msg, args) => frente6.raridadeselenco(sock, msg, args),
};
