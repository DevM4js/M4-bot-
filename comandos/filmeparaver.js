// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $filmeparaver: Filmes pra ver com voto do grupo: $filmeparaver <filme> | votar | assistido
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'filmeparaver', aliases: [], description: 'Filmes pra ver com voto do grupo: $filmeparaver <filme> | votar | assistido',
  async run(sock, msg, args) { return frente4.handlers.filmeparaver(sock, msg, args); } };
