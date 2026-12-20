// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'cancelaraviso',
  aliases: [],
  description: 'Cancela aviso agendado: $cancelaraviso <código> (só ADM)',
  run: (sock, msg, args) => frente6.cancelaraviso(sock, msg, args),
};
