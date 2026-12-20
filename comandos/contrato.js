// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $contrato: Contrato de entrega de material com recompensa
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'contrato', aliases: [], description: 'Contrato de entrega de material com recompensa',
  async run(sock, msg, args) { return frente4.handlers.contrato(sock, msg, args); } };
