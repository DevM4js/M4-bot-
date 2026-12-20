// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $pedreiro: Trabalhar de pedreiro: gasta energia, pedra rende bônus
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'pedreiro', aliases: [], description: 'Trabalhar de pedreiro: gasta energia, pedra rende bônus',
  async run(sock, msg, args) { return frente4.handlers.pedreiro(sock, msg, args); } };
