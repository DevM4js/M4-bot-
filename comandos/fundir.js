// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $fundir: Fundir 4 pedra + 2 carvão em 1 ferro
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'fundir', aliases: [], description: 'Fundir 4 pedra + 2 carvão em 1 ferro',
  async run(sock, msg, args) { return frente4.handlers.fundir(sock, msg, args); } };
