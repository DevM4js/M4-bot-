// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $registrosonho: Diário de sonhos: $registrosonho <o que sonhou> | lista
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'registrosonho', aliases: [], description: 'Diário de sonhos: $registrosonho <o que sonhou> | lista',
  async run(sock, msg, args) { return frente4.handlers.registrosonho(sock, msg, args); } };
