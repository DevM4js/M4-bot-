// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'paiseselenco',
  aliases: [],
  description: 'Nacionalidades dos jogadores do seu elenco',
  run: (sock, msg, args) => frente6.paiseselenco(sock, msg, args),
};
