// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $rotinamanha: Checklist da rotina da manhã: $rotinamanha definir/marcar
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'rotinamanha', aliases: [], description: 'Checklist da rotina da manhã: $rotinamanha definir/marcar',
  async run(sock, msg, args) { return frente4.handlers.rotinamanha(sock, msg, args); } };
