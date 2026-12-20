// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $garcom: Trabalhar de garçom: gorjeta frequente
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'garcom', aliases: [], description: 'Trabalhar de garçom: gorjeta frequente',
  async run(sock, msg, args) { return frente4.handlers.garcom(sock, msg, args); } };
