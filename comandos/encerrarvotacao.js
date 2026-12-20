// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'encerrarvotacao',
  aliases: [],
  description: 'Encerra a votação e anuncia o resultado (só ADM)',
  run: (sock, msg, args) => frente6.encerrarvotacao(sock, msg, args),
};
