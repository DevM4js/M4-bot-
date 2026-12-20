// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $clubedolivro: Clube do livro do grupo: $clubedolivro definir/capitulo
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'clubedolivro', aliases: [], description: 'Clube do livro do grupo: $clubedolivro definir/capitulo',
  async run(sock, msg, args) { return frente4.handlers.clubedolivro(sock, msg, args); } };
