// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $festacasa: Festa em casa 1x por dia: karma, presentes e pets felizes
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'festacasa', aliases: [], description: 'Festa em casa 1x por dia: karma, presentes e pets felizes',
  async run(sock, msg, args) { return frente4.handlers.festacasa(sock, msg, args); } };
