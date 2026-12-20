// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $aceitaroferta: Aceita oferta de venda: $aceitaroferta <número>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'aceitaroferta', aliases: [], description: 'Aceita oferta de venda: $aceitaroferta <número>',
  async run(sock, msg, args) { return frente4.handlers.aceitaroferta(sock, msg, args); } };
