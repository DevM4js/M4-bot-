// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $exercicio: Registro de exercício: $exercicio <tipo> <minutos>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'exercicio', aliases: [], description: 'Registro de exercício: $exercicio <tipo> <minutos>',
  async run(sock, msg, args) { return frente4.handlers.exercicio(sock, msg, args); } };
