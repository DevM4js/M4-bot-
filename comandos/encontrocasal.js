// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $encontrocasal: Encontro com seu par: pontos do casal
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'encontrocasal', aliases: [], description: 'Encontro com seu par: pontos do casal',
  async run(sock, msg, args) { return frente4.handlers.encontrocasal(sock, msg, args); } };
