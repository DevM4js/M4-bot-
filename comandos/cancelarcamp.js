// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'cancelarcamp', aliases: [], description: 'ADM cancela o campeonato do grupo',
  run: (sock, msg, args) => futebol.cmdCancelarCamp(sock, msg, args) };
