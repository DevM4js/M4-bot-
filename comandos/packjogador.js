// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'packjogador', aliases: ['packfut'], description: 'Compra pack de jogador: $packjogador prata/ouro/lenda',
  run: (sock, msg, args) => futebol.cmdPackJogador(sock, msg, args) };
