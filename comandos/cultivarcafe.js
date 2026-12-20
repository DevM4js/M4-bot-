// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $cultivarcafe: Plantar café: colhe em 24h, vende caro
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'cultivarcafe', aliases: [], description: 'Plantar café: colhe em 24h, vende caro',
  async run(sock, msg, args) { return frente4.handlers.cultivarcafe(sock, msg, args); } };
