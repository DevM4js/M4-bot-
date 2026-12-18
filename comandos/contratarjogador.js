// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'contratarjogador', aliases: [], description: 'Contrata jogador: $contratarjogador <nome>',
  run: (sock, msg, args) => futebol.cmdContratarJogador(sock, msg, args) };
