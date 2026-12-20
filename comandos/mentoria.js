// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $mentoria: Mentoria do grupo: $mentoria oferecer/buscar <tema>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'mentoria', aliases: [], description: 'Mentoria do grupo: $mentoria oferecer/buscar <tema>',
  async run(sock, msg, args) { return frente4.handlers.mentoria(sock, msg, args); } };
