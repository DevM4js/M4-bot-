// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $interesses: Quem do grupo combina com seus interesses
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'interesses', aliases: [], description: 'Quem do grupo combina com seus interesses',
  async run(sock, msg, args) { return frente4.handlers.interesses(sock, msg, args); } };
