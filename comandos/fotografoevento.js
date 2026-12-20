// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $fotografoevento: Fotografar evento: paga bem com chance de gorjeta
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'fotografoevento', aliases: [], description: 'Fotografar evento: paga bem com chance de gorjeta',
  async run(sock, msg, args) { return frente4.handlers.fotografoevento(sock, msg, args); } };
