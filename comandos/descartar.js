// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'descartar', aliases: ['descartarjogador', 'limparelenco'], description: 'Descarta jogadores fora dos 18 ideais por GOLD: $descartar, $descartar confirmar ou $descartar <nome>',
  run: (sock, msg, args) => futebol.cmdDescartar(sock, msg, args) };
