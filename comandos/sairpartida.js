// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'sairpartida', aliases: ['abandonarpartida', 'encerrarpartida'], description: 'Sai/encerra a partida em andamento (quem sai perde por W.O.)',
  run: (sock, msg, args) => futebol.cmdSairPartida(sock, msg, args) };
