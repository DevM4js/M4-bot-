// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'abrirpack', aliases: [], description: 'Abre pack de jogador: $abrirpack prata/ouro/lenda/todos (todos de uma vez)',
  run: (sock, msg, args) => futebol.cmdAbrirPack(sock, msg, args) };
