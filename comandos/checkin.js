// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $checkin: Check-in diário com sequência de dias
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'checkin', aliases: [], description: 'Check-in diário com sequência de dias',
  async run(sock, msg, args) { return frente4.handlers.checkin(sock, msg, args); } };
