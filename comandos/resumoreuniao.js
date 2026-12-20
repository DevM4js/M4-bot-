// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $resumoreuniao: Atas e decisões do grupo: $resumoreuniao <decisão> | lista
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'resumoreuniao', aliases: [], description: 'Atas e decisões do grupo: $resumoreuniao <decisão> | lista',
  async run(sock, msg, args) { return frente4.handlers.resumoreuniao(sock, msg, args); } };
