// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $explorarmasmorra: Masmorra com escolhas: esquerda/direita/descer e sair com tesouro
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'explorarmasmorra', aliases: [], description: 'Masmorra com escolhas: esquerda/direita/descer e sair com tesouro',
  async run(sock, msg, args) { return frente4.handlers.explorarmasmorra(sock, msg, args); } };
