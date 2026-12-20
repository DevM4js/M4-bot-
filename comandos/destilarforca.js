// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $destilarforca: Destilar elixir de força com cogumelo + flor dourada
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'destilarforca', aliases: [], description: 'Destilar elixir de força com cogumelo + flor dourada',
  async run(sock, msg, args) { return frente4.handlers.destilarforca(sock, msg, args); } };
