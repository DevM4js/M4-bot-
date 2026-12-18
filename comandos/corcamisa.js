// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'corcamisa', aliases: ['camisa', 'coruniforme'], description: 'Escolhe a cor da camisa do time: $corcamisa azul',
  run: (sock, msg, args) => futebol.cmdCorCamisa(sock, msg, args) };
