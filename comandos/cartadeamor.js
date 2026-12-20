// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $cartadeamor: Gera carta de amor personalizada: $cartadeamor <nome> ou @pessoa
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'cartadeamor', aliases: [], description: 'Gera carta de amor personalizada: $cartadeamor <nome> ou @pessoa',
  async run(sock, msg, args) { return frente4.handlers.cartadeamor(sock, msg, args); } };
