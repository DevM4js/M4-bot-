// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $aprendizado: O que aprendeu hoje: $aprendizado <texto> | lista | sortear
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'aprendizado', aliases: [], description: 'O que aprendeu hoje: $aprendizado <texto> | lista | sortear',
  async run(sock, msg, args) { return frente4.handlers.aprendizado(sock, msg, args); } };
