// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $cultivarcana: Plantar cana-de-açúcar: colhe em 12h
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'cultivarcana', aliases: [], description: 'Plantar cana-de-açúcar: colhe em 12h',
  async run(sock, msg, args) { return frente4.handlers.cultivarcana(sock, msg, args); } };
