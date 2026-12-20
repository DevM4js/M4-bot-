// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $cultivartomate: Plantar tomate: colhe em 2h, risco de praga
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'cultivartomate', aliases: [], description: 'Plantar tomate: colhe em 2h, risco de praga',
  async run(sock, msg, args) { return frente4.handlers.cultivartomate(sock, msg, args); } };
