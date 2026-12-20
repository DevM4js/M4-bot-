// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $bancocla: Banco do clã: depositar (membros) e sacar (líder)
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'bancocla', aliases: [], description: 'Banco do clã: depositar (membros) e sacar (líder)',
  async run(sock, msg, args) { return frente4.handlers.bancocla(sock, msg, args); } };
