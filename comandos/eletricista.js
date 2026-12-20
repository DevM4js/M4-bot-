// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $eletricista: Trabalhar de eletricista: paga bem, risco de choque
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'eletricista', aliases: [], description: 'Trabalhar de eletricista: paga bem, risco de choque',
  async run(sock, msg, args) { return frente4.handlers.eletricista(sock, msg, args); } };
