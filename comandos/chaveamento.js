// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $chaveamento: Chaveamento mata-mata do grupo: $chaveamento criar/vencedor
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'chaveamento', aliases: [], description: 'Chaveamento mata-mata do grupo: $chaveamento criar/vencedor',
  async run(sock, msg, args) { return frente4.handlers.chaveamento(sock, msg, args); } };
