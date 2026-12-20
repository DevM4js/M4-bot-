// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'anobissexto',
  aliases: [],
  description: 'O ano é bissexto? $anobissexto [ano]',
  run: (sock, msg, args) => frente6.anobissexto(sock, msg, args),
};
