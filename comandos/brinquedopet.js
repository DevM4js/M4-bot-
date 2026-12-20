// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $brinquedopet: Brinquedo pro pet: compra e brinca pra felicidade
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'brinquedopet', aliases: [], description: 'Brinquedo pro pet: compra e brinca pra felicidade',
  async run(sock, msg, args) { return frente4.handlers.brinquedopet(sock, msg, args); } };
