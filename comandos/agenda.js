// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $agenda: Agenda pessoal: $agenda add <dd/mm> <hh:mm> <compromisso> | lista | remover
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'agenda', aliases: [], description: 'Agenda pessoal: $agenda add <dd/mm> <hh:mm> <compromisso> | lista | remover',
  async run(sock, msg, args) { return frente4.handlers.agenda(sock, msg, args); } };
