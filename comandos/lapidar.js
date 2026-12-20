// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $lapidar: Lapidar esmeralda/diamante: vende 1,8x ou a pedra racha
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'lapidar', aliases: [], description: 'Lapidar esmeralda/diamante: vende 1,8x ou a pedra racha',
  async run(sock, msg, args) { return frente4.handlers.lapidar(sock, msg, args); } };
