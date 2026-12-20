// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $apicultura: Colmeia de abelhas: coleta mel a cada 12h e vende
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'apicultura', aliases: [], description: 'Colmeia de abelhas: coleta mel a cada 12h e vende',
  async run(sock, msg, args) { return frente4.handlers.apicultura(sock, msg, args); } };
