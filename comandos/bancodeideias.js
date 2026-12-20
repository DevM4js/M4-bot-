// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $bancodeideias: Banco de ideias: $bancodeideias <ideia> | lista | sortear
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'bancodeideias', aliases: [], description: 'Banco de ideias: $bancodeideias <ideia> | lista | sortear',
  async run(sock, msg, args) { return frente4.handlers.bancodeideias(sock, msg, args); } };
