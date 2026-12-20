// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $professorparticular: Aula particular (nível 3+): paga e dá XP extra
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'professorparticular', aliases: [], description: 'Aula particular (nível 3+): paga e dá XP extra',
  async run(sock, msg, args) { return frente4.handlers.professorparticular(sock, msg, args); } };
