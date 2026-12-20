// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $catadorreciclavel: Coletar recicláveis: paga pouco, pode achar ferro
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'catadorreciclavel', aliases: [], description: 'Coletar recicláveis: paga pouco, pode achar ferro',
  async run(sock, msg, args) { return frente4.handlers.catadorreciclavel(sock, msg, args); } };
