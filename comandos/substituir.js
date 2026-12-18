// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'substituir', aliases: ['substituicao'], description: 'Substituição: $substituir <quem sai> | <quem entra>',
  run: (sock, msg, args) => futebol.cmdSubstituir(sock, msg, args) };
