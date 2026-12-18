// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'criartime', aliases: [], description: 'Cria seu time do Ultimate Team e ganha packs: $criartime <nome>',
  run: (sock, msg, args) => futebol.cmdCriarTime(sock, msg, args) };
