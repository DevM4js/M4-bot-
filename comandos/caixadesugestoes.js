// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $caixadesugestoes: Caixa de sugestões do grupo sem nome na lista
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'caixadesugestoes', aliases: [], description: 'Caixa de sugestões do grupo sem nome na lista',
  async run(sock, msg, args) { return frente4.handlers.caixadesugestoes(sock, msg, args); } };
