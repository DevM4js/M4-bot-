// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $medalhas: Suas medalhas das atividades novas
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'medalhas', aliases: [], description: 'Suas medalhas das atividades novas',
  async run(sock, msg, args) { return frente4.handlers.medalhas(sock, msg, args); } };
