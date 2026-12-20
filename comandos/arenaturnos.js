// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $arenaturnos: Arena PvP por turnos: $arenaturnos @pessoa [aposta]
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'arenaturnos', aliases: [], description: 'Arena PvP por turnos: $arenaturnos @pessoa [aposta]',
  async run(sock, msg, args) { return frente4.handlers.arenaturnos(sock, msg, args); } };
