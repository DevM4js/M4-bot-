// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $bolaoamigos: Bolão de palpites sem dinheiro: $bolaoamigos criar/votar/encerrar/ranking
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'bolaoamigos', aliases: [], description: 'Bolão de palpites sem dinheiro: $bolaoamigos criar/votar/encerrar/ranking',
  async run(sock, msg, args) { return frente4.handlers.bolaoamigos(sock, msg, args); } };
