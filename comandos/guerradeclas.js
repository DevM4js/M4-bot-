// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $guerradeclas: Guerra de clãs: vencedor saqueia 10% do banco rival
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'guerradeclas', aliases: [], description: 'Guerra de clãs: vencedor saqueia 10% do banco rival',
  async run(sock, msg, args) { return frente4.handlers.guerradeclas(sock, msg, args); } };
