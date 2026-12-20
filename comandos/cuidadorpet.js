// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $cuidadorpet: Cuidar do pet dos outros por moedas e gorjeta
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'cuidadorpet', aliases: [], description: 'Cuidar do pet dos outros por moedas e gorjeta',
  async run(sock, msg, args) { return frente4.handlers.cuidadorpet(sock, msg, args); } };
