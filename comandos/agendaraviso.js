// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'agendaraviso',
  aliases: [],
  description: 'Agenda aviso por horário: $agendaraviso <HH:MM> <texto> (só ADM)',
  run: (sock, msg, args) => frente6.agendaraviso(sock, msg, args),
};
