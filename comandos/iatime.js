// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'iatime', aliases: ['montartime', 'timeia', 'iaescalar'], description: 'IA monta seu melhor time 4-3-3 automaticamente: $iatime',
  run: (sock, msg, args) => futebol.cmdIaTime(sock, msg, args) };
