// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $emprestei: Controle de item emprestado: $emprestei <item> para <nome> | lista | devolveu
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'emprestei', aliases: [], description: 'Controle de item emprestado: $emprestei <item> para <nome> | lista | devolveu',
  async run(sock, msg, args) { return frente4.handlers.emprestei(sock, msg, args); } };
