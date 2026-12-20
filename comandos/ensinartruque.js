// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $ensinartruque: Ensina truque ao pet e faz show por moedas
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'ensinartruque', aliases: [], description: 'Ensina truque ao pet e faz show por moedas',
  async run(sock, msg, args) { return frente4.handlers.ensinartruque(sock, msg, args); } };
