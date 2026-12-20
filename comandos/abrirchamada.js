// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'abrirchamada',
  aliases: [],
  description: 'Abre chamada de presença: $abrirchamada <tema> (só ADM)',
  run: (sock, msg, args) => frente6.abrirchamada(sock, msg, args),
};
