// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $mesversario: Tempo de namoro/casamento e próximo mesversário
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'mesversario', aliases: [], description: 'Tempo de namoro/casamento e próximo mesversário',
  async run(sock, msg, args) { return frente4.handlers.mesversario(sock, msg, args); } };
