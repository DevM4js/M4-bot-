// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'entrarcamp', aliases: [], description: 'Entra no campeonato do grupo com seu time',
  run: (sock, msg, args) => futebol.cmdEntrarCamp(sock, msg, args) };
