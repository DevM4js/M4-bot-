// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'venderjogador', aliases: [], description: 'Vende jogador do elenco por GOLD: $venderjogador <nome>',
  run: (sock, msg, args) => futebol.cmdVenderJogador(sock, msg, args) };
