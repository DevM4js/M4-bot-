// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $carreira: Suas profissões, níveis e pagamentos
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'carreira', aliases: [], description: 'Suas profissões, níveis e pagamentos',
  async run(sock, msg, args) { return frente4.handlers.carreira(sock, msg, args); } };
