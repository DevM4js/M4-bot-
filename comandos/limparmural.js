// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'limparmural',
  aliases: [],
  description: 'Apaga todos os recados do mural (só ADM)',
  run: (sock, msg, args) => frente6.limparmural(sock, msg, args),
};
