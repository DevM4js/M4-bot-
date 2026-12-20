// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $perfumaria: Perfume artesanal de flor dourada e ervas pra vender
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'perfumaria', aliases: [], description: 'Perfume artesanal de flor dourada e ervas pra vender',
  async run(sock, msg, args) { return frente4.handlers.perfumaria(sock, msg, args); } };
