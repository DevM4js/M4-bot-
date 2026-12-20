// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $humorgrupo: Média anônima do humor do grupo hoje
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'humorgrupo', aliases: [], description: 'Média anônima do humor do grupo hoje',
  async run(sock, msg, args) { return frente4.handlers.humorgrupo(sock, msg, args); } };
