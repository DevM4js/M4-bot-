// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $abastecer: Abastece o carro: $abastecer <litros> (5 moedas/litro)
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'abastecer', aliases: [], description: 'Abastece o carro: $abastecer <litros> (5 moedas/litro)',
  async run(sock, msg, args) { return frente4.handlers.abastecer(sock, msg, args); } };
