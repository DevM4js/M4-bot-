// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $presenteaniversario: Ideias de presente pelos interesses: $presenteaniversario @pessoa
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'presenteaniversario', aliases: [], description: 'Ideias de presente pelos interesses: $presenteaniversario @pessoa',
  async run(sock, msg, args) { return frente4.handlers.presenteaniversario(sock, msg, args); } };
