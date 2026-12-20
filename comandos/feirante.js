// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $feirante: Vende material pelo preço do dia: $feirante vender <material> [qtd]
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'feirante', aliases: [], description: 'Vende material pelo preço do dia: $feirante vender <material> [qtd]',
  async run(sock, msg, args) { return frente4.handlers.feirante(sock, msg, args); } };
