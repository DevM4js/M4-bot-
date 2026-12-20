// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $diariobordo: Diário de bordo pessoal: $diariobordo <como foi o dia> | lista
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'diariobordo', aliases: [], description: 'Diário de bordo pessoal: $diariobordo <como foi o dia> | lista',
  async run(sock, msg, args) { return frente4.handlers.diariobordo(sock, msg, args); } };
