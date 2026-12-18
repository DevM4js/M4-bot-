// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'iniciarcamp', aliases: [], description: 'ADM começa o campeonato do grupo',
  run: (sock, msg, args) => futebol.cmdIniciarCamp(sock, msg, args) };
