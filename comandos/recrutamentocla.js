// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $recrutamentocla: Anúncio de recrutamento do seu clã
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'recrutamentocla', aliases: [], description: 'Anúncio de recrutamento do seu clã',
  async run(sock, msg, args) { return frente4.handlers.recrutamentocla(sock, msg, args); } };
