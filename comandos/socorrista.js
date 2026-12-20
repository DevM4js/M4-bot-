// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $socorrista: Socorrista: pagamento, karma e XP extra
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'socorrista', aliases: [], description: 'Socorrista: pagamento, karma e XP extra',
  async run(sock, msg, args) { return frente4.handlers.socorrista(sock, msg, args); } };
