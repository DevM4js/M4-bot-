// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $mecanico: Trabalhar de mecânico: ferro no inventário rende bônus
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'mecanico', aliases: [], description: 'Trabalhar de mecânico: ferro no inventário rende bônus',
  async run(sock, msg, args) { return frente4.handlers.mecanico(sock, msg, args); } };
