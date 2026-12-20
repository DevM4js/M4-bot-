// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $ofertavenda: Oferta de venda de item em custódia: $ofertavenda @pessoa <item> <preço>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'ofertavenda', aliases: [], description: 'Oferta de venda de item em custódia: $ofertavenda @pessoa <item> <preço>',
  async run(sock, msg, args) { return frente4.handlers.ofertavenda(sock, msg, args); } };
