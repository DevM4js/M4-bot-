// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $promessa: Promessa com prazo: $promessa <texto> em <dias> dias | cumprir | lista
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'promessa', aliases: [], description: 'Promessa com prazo: $promessa <texto> em <dias> dias | cumprir | lista',
  async run(sock, msg, args) { return frente4.handlers.promessa(sock, msg, args); } };
