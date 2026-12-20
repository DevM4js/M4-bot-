// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $fiado: Controle de fiado pessoal: $fiado <nome> <valor> | lista | pagou
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'fiado', aliases: [], description: 'Controle de fiado pessoal: $fiado <nome> <valor> | lista | pagou',
  async run(sock, msg, args) { return frente4.handlers.fiado(sock, msg, args); } };
