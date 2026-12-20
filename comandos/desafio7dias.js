// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $desafio7dias: Desafio de 7 dias do grupo: $desafio7dias criar/entrar/marcar/ranking
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'desafio7dias', aliases: [], description: 'Desafio de 7 dias do grupo: $desafio7dias criar/entrar/marcar/ranking',
  async run(sock, msg, args) { return frente4.handlers.desafio7dias(sock, msg, args); } };
