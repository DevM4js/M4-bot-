// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $pescanoturna: Pesca noturna (18h-5h) com isca: peixes raros
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'pescanoturna', aliases: [], description: 'Pesca noturna (18h-5h) com isca: peixes raros',
  async run(sock, msg, args) { return frente4.handlers.pescanoturna(sock, msg, args); } };
