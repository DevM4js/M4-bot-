// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $sessoesestudo: Sessões de estudo em minutos: $sessoesestudo <matéria> <minutos>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'sessoesestudo', aliases: [], description: 'Sessões de estudo em minutos: $sessoesestudo <matéria> <minutos>',
  async run(sock, msg, args) { return frente4.handlers.sessoesestudo(sock, msg, args); } };
