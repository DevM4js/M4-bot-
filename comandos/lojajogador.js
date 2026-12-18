// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'lojajogador', aliases: [], description: 'Loja de jogadores do Ultimate Team',
  run: (sock, msg, args) => futebol.cmdLojaJogador(sock, msg, args) };
