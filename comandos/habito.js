// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $habito: Hábitos com sequência de dias: $habito criar/marcar/lista
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'habito', aliases: [], description: 'Hábitos com sequência de dias: $habito criar/marcar/lista',
  async run(sock, msg, args) { return frente4.handlers.habito(sock, msg, args); } };
