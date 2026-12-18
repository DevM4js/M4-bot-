// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'packtime', aliases: ['packclube', 'packdotime'], description: 'Pack com todos os jogadores de um time grande: $packtime barcelona/corinthians',
  run: (sock, msg, args) => futebol.cmdPackTime(sock, msg, args) };
