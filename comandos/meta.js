// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $meta: Metas pessoais com progresso: $meta criar <nome> <alvo> | progresso | lista
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'meta', aliases: [], description: 'Metas pessoais com progresso: $meta criar <nome> <alvo> | progresso | lista',
  async run(sock, msg, args) { return frente4.handlers.meta(sock, msg, args); } };
