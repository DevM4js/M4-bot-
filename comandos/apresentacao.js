// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $apresentacao: Cartão de apresentação e interesses: $apresentacao salvar/interesses/@pessoa
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'apresentacao', aliases: [], description: 'Cartão de apresentação e interesses: $apresentacao salvar/interesses/@pessoa',
  async run(sock, msg, args) { return frente4.handlers.apresentacao(sock, msg, args); } };
