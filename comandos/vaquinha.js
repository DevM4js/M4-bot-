// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $vaquinha: Vaquinha do grupo com moedas do RPG e meta
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'vaquinha', aliases: [], description: 'Vaquinha do grupo com moedas do RPG e meta',
  async run(sock, msg, args) { return frente4.handlers.vaquinha(sock, msg, args); } };
