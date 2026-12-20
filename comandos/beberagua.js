// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $beberagua: Copos de água do dia e meta: $beberagua [meta <copos>]
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'beberagua', aliases: [], description: 'Copos de água do dia e meta: $beberagua [meta <copos>]',
  async run(sock, msg, args) { return frente4.handlers.beberagua(sock, msg, args); } };
