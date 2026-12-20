// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $cartaoaniversario: Cartão de aniversário personalizado: $cartaoaniversario <nome> [idade]
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'cartaoaniversario', aliases: [], description: 'Cartão de aniversário personalizado: $cartaoaniversario <nome> [idade]',
  async run(sock, msg, args) { return frente4.handlers.cartaoaniversario(sock, msg, args); } };
