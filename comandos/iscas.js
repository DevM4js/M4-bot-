// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $iscas: Loja de iscas: minhoca, camarão e artificial
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'iscas', aliases: [], description: 'Loja de iscas: minhoca, camarão e artificial',
  async run(sock, msg, args) { return frente4.handlers.iscas(sock, msg, args); } };
