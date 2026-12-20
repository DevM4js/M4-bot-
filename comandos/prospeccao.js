// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $prospeccao: Prospecta veio de minério pra mineração profunda
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'prospeccao', aliases: [], description: 'Prospecta veio de minério pra mineração profunda',
  async run(sock, msg, args) { return frente4.handlers.prospeccao(sock, msg, args); } };
