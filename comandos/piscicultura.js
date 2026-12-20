// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $piscicultura: Tanque de peixes: colhe a cada 24h, alimentar dobra
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'piscicultura', aliases: [], description: 'Tanque de peixes: colhe a cada 24h, alimentar dobra',
  async run(sock, msg, args) { return frente4.handlers.piscicultura(sock, msg, args); } };
