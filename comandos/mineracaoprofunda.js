// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $mineracaoprofunda: Mineração profunda (nível 5+): minério raro, risco de desabamento
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'mineracaoprofunda', aliases: [], description: 'Mineração profunda (nível 5+): minério raro, risco de desabamento',
  async run(sock, msg, args) { return frente4.handlers.mineracaoprofunda(sock, msg, args); } };
