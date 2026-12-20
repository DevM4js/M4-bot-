// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $registrosono: Registro de sono: $registrosono <horas> [qualidade 1-5]
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'registrosono', aliases: [], description: 'Registro de sono: $registrosono <horas> [qualidade 1-5]',
  async run(sock, msg, args) { return frente4.handlers.registrosono(sock, msg, args); } };
