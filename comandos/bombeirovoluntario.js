// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $bombeirovoluntario: Bombeiro voluntário: risco alto, karma e pagamento
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'bombeirovoluntario', aliases: [], description: 'Bombeiro voluntário: risco alto, karma e pagamento',
  async run(sock, msg, args) { return frente4.handlers.bombeirovoluntario(sock, msg, args); } };
