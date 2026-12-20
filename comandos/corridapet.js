// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $corridapet: Corrida de pets: $corridapet @pessoa
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'corridapet', aliases: [], description: 'Corrida de pets: $corridapet @pessoa',
  async run(sock, msg, args) { return frente4.handlers.corridapet(sock, msg, args); } };
