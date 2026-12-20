// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $achadoseperdidos: Achados e perdidos do grupo: $achadoseperdidos achei/perdi <item>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'achadoseperdidos', aliases: [], description: 'Achados e perdidos do grupo: $achadoseperdidos achei/perdi <item>',
  async run(sock, msg, args) { return frente4.handlers.achadoseperdidos(sock, msg, args); } };
