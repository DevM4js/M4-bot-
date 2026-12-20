// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $buqueflores: Entrega buquê de flores pra alguém: $buqueflores @pessoa
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'buqueflores', aliases: [], description: 'Entrega buquê de flores pra alguém: $buqueflores @pessoa',
  async run(sock, msg, args) { return frente4.handlers.buqueflores(sock, msg, args); } };
