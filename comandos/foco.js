// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $foco: Sessão de foco cronometrada: $foco iniciar <minutos> | concluir
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'foco', aliases: [], description: 'Sessão de foco cronometrada: $foco iniciar <minutos> | concluir',
  async run(sock, msg, args) { return frente4.handlers.foco(sock, msg, args); } };
