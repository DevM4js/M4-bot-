// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $montartimes: Sorteia times equilibrados: $montartimes <nº> <nome1, nome2...>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'montartimes', aliases: [], description: 'Sorteia times equilibrados: $montartimes <nº> <nome1, nome2...>',
  async run(sock, msg, args) { return frente4.handlers.montartimes(sock, msg, args); } };
