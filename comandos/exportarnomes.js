// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'exportarnomes',
  aliases: [],
  description: 'Lista de nomes registrados do grupo, sem números (só ADM)',
  run: (sock, msg, args) => frente6.exportarnomes(sock, msg, args),
};
