// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'verjogador', aliases: ['buildjogador'], description: 'Build completa do jogador: $verjogador <nome>',
  run: (sock, msg, args) => futebol.cmdVerJogador(sock, msg, args) };
