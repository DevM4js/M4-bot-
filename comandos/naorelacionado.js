// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'naorelacionado', aliases: [], description: 'Tira jogador dos relacionados: $naorelacionado <nome>',
  run: (sock, msg, args) => futebol.cmdMoverPapel('nao', 'naorelacionado')(sock, msg, args) };
