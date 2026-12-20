// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $titulorpg: Equipa título das suas medalhas
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'titulorpg', aliases: [], description: 'Equipa título das suas medalhas',
  async run(sock, msg, args) { return frente4.handlers.titulorpg(sock, msg, args); } };
