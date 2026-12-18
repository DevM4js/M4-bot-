// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'assistir', aliases: ['assistirpartida', 'verjogo'], description: 'Assiste a partida rolando em HTML: $assistir ou $assistir @pessoa',
  run: (sock, msg, args) => futebol.cmdJogar(sock, msg, args, { assistir: true }) };
