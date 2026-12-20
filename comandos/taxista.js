// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $taxista: Trabalhar de taxista (precisa de carro próprio ou alugado)
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'taxista', aliases: [], description: 'Trabalhar de taxista (precisa de carro próprio ou alugado)',
  async run(sock, msg, args) { return frente4.handlers.taxista(sock, msg, args); } };
