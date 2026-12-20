// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $cultivarmandioca: Plantar mandioca: colhe em 6h
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'cultivarmandioca', aliases: [], description: 'Plantar mandioca: colhe em 6h',
  async run(sock, msg, args) { return frente4.handlers.cultivarmandioca(sock, msg, args); } };
