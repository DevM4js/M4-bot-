// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'reserva', aliases: [], description: 'Coloca jogador no banco de reservas: $reserva <nome>',
  run: (sock, msg, args) => futebol.cmdMoverPapel('reserva', 'reserva')(sock, msg, args) };
