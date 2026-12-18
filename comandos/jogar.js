// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'jogar', aliases: ['partida'], description: 'Partida do seu time: $jogar ou $jogar @pessoa',
  run: (sock, msg, args) => futebol.cmdJogar(sock, msg, args) };
