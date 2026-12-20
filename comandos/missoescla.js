// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $missoescla: Missão semanal coletiva do clã com prêmio pra todos
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'missoescla', aliases: [], description: 'Missão semanal coletiva do clã com prêmio pra todos',
  async run(sock, msg, args) { return frente4.handlers.missoescla(sock, msg, args); } };
