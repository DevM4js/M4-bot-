// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $relaxarcasa: Relaxar em casa: recupera energia e vida pelo conforto
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'relaxarcasa', aliases: [], description: 'Relaxar em casa: recupera energia e vida pelo conforto',
  async run(sock, msg, args) { return frente4.handlers.relaxarcasa(sock, msg, args); } };
