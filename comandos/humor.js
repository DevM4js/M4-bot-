// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $humor: Registra seu humor de 1 a 5 e vê o gráfico: $humor <1-5>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'humor', aliases: [], description: 'Registra seu humor de 1 a 5 e vê o gráfico: $humor <1-5>',
  async run(sock, msg, args) { return frente4.handlers.humor(sock, msg, args); } };
