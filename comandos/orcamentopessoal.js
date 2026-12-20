// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $orcamentopessoal: Orçamento do mês por categoria: $orcamentopessoal limite/gastar/resumo
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'orcamentopessoal', aliases: [], description: 'Orçamento do mês por categoria: $orcamentopessoal limite/gastar/resumo',
  async run(sock, msg, args) { return frente4.handlers.orcamentopessoal(sock, msg, args); } };
