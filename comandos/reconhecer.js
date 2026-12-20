// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $reconhecer: Reconhece conquista de alguém no mural: $reconhecer @pessoa <conquista>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'reconhecer', aliases: [], description: 'Reconhece conquista de alguém no mural: $reconhecer @pessoa <conquista>',
  async run(sock, msg, args) { return frente4.handlers.reconhecer(sock, msg, args); } };
