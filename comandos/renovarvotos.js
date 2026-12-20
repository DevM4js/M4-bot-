// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $renovarvotos: Renovar votos de casamento (30 em 30 dias)
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'renovarvotos', aliases: [], description: 'Renovar votos de casamento (30 em 30 dias)',
  async run(sock, msg, args) { return frente4.handlers.renovarvotos(sock, msg, args); } };
