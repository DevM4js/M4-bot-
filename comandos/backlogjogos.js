// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $backlogjogos: Backlog de jogos pessoal: $backlogjogos add/jogando/zerei/lista
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'backlogjogos', aliases: [], description: 'Backlog de jogos pessoal: $backlogjogos add/jogando/zerei/lista',
  async run(sock, msg, args) { return frente4.handlers.backlogjogos(sock, msg, args); } };
