// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $concursopet: Concurso de pets 1x por dia com prêmio por nota
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'concursopet', aliases: [], description: 'Concurso de pets 1x por dia com prêmio por nota',
  async run(sock, msg, args) { return frente4.handlers.concursopet(sock, msg, args); } };
