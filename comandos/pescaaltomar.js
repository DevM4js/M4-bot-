// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $pescaaltomar: Pesca em alto-mar de barco: peixes grandes, risco de enjoo
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'pescaaltomar', aliases: [], description: 'Pesca em alto-mar de barco: peixes grandes, risco de enjoo',
  async run(sock, msg, args) { return frente4.handlers.pescaaltomar(sock, msg, args); } };
