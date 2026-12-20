// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $vacinapet: Vacina o pet por 7 dias e melhora a saúde
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'vacinapet', aliases: [], description: 'Vacina o pet por 7 dias e melhora a saúde',
  async run(sock, msg, args) { return frente4.handlers.vacinapet(sock, msg, args); } };
