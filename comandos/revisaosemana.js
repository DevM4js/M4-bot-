// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $revisaosemana: Revisão da semana com nota: $revisaosemana <1-10> <texto>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'revisaosemana', aliases: [], description: 'Revisão da semana com nota: $revisaosemana <1-10> <texto>',
  async run(sock, msg, args) { return frente4.handlers.revisaosemana(sock, msg, args); } };
