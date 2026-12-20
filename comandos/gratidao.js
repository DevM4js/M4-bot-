// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $gratidao: Diário de gratidão: $gratidao <pelo que é grato> | lista
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'gratidao', aliases: [], description: 'Diário de gratidão: $gratidao <pelo que é grato> | lista',
  async run(sock, msg, args) { return frente4.handlers.gratidao(sock, msg, args); } };
