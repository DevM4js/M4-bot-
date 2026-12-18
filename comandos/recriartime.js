// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'recriartime', aliases: ['reiniciartime'], description: 'Recria seu time já formado e preenchido (uma vez só): $recriartime',
  run: (sock, msg, args) => futebol.cmdRecriarTime(sock, msg, args) };
