// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'escalar', aliases: ['escalartime'], description: 'Escala o time principal 4-3-3: $escalar ou $escalar <nome>',
  run: (sock, msg, args) => futebol.cmdEscalar(sock, msg, args) };
