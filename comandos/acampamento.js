// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $acampamento: Acampar com madeira ou moedas: recupera vida e energia
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'acampamento', aliases: [], description: 'Acampar com madeira ou moedas: recupera vida e energia',
  async run(sock, msg, args) { return frente4.handlers.acampamento(sock, msg, args); } };
