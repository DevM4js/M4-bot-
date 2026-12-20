// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $jardineiro: Trabalhar de jardineiro: pode achar erva medicinal
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'jardineiro', aliases: [], description: 'Trabalhar de jardineiro: pode achar erva medicinal',
  async run(sock, msg, args) { return frente4.handlers.jardineiro(sock, msg, args); } };
