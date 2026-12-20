// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $corridarua: Corrida de rua: prêmio, risco de multa ou quebra
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'corridarua', aliases: [], description: 'Corrida de rua: prêmio, risco de multa ou quebra',
  async run(sock, msg, args) { return frente4.handlers.corridarua(sock, msg, args); } };
