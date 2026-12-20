// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'inativosgp',
  aliases: [],
  description: 'Quem tá sem falar há X dias: $inativosgp [dias] (só ADM)',
  run: (sock, msg, args) => frente6.inativosgp(sock, msg, args),
};
