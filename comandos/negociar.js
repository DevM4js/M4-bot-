// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'negociar', aliases: ['comprarcarta'], description: 'Comprar carta de outro jogador: $negociar Neymar @Eric 2500 (ele responde sim ou não)',
  run: (sock, msg, args) => futebol.cmdNegociar(sock, msg, args) };
