// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'penaltipvp', aliases: [], description: 'Pênalti PVP em tela HTML clicável: $penaltipvp @pessoa (5 cobranças de cada um, morte súbita se empatar)',
  run: (sock, msg, args) => futebol.cmdPenaltiPvp(sock, msg, args) };
