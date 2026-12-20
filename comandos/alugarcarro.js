// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $alugarcarro: Aluga carro por 24h pra taxista e corrida
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'alugarcarro', aliases: [], description: 'Aluga carro por 24h pra taxista e corrida',
  async run(sock, msg, args) { return frente4.handlers.alugarcarro(sock, msg, args); } };
