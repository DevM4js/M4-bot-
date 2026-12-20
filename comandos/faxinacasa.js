// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $faxinacasa: Faxina em casa: limpeza melhora o descanso
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'faxinacasa', aliases: [], description: 'Faxina em casa: limpeza melhora o descanso',
  async run(sock, msg, args) { return frente4.handlers.faxinacasa(sock, msg, args); } };
