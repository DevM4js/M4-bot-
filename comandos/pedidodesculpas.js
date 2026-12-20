// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $pedidodesculpas: Gera pedido de desculpas sincero: $pedidodesculpas <nome> <motivo>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'pedidodesculpas', aliases: [], description: 'Gera pedido de desculpas sincero: $pedidodesculpas <nome> <motivo>',
  async run(sock, msg, args) { return frente4.handlers.pedidodesculpas(sock, msg, args); } };
