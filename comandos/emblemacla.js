// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $emblemacla: Emblema e lema do clã (líder define)
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'emblemacla', aliases: [], description: 'Emblema e lema do clã (líder define)',
  async run(sock, msg, args) { return frente4.handlers.emblemacla(sock, msg, args); } };
