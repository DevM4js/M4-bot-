// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $museu: Museu do reino: doa peças, pontos de curador e ranking
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'museu', aliases: [], description: 'Museu do reino: doa peças, pontos de curador e ranking',
  async run(sock, msg, args) { return frente4.handlers.museu(sock, msg, args); } };
