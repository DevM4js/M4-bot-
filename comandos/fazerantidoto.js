// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $fazerantidoto: Fazer antídoto com 2 ervas + 1 cogumelo
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'fazerantidoto', aliases: [], description: 'Fazer antídoto com 2 ervas + 1 cogumelo',
  async run(sock, msg, args) { return frente4.handlers.fazerantidoto(sock, msg, args); } };
