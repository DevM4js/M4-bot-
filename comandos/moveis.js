// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $moveis: Loja de móveis da sua casa: conforto recupera energia
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'moveis', aliases: [], description: 'Loja de móveis da sua casa: conforto recupera energia',
  async run(sock, msg, args) { return frente4.handlers.moveis(sock, msg, args); } };
