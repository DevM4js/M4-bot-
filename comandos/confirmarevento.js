// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'confirmarevento',
  aliases: [],
  description: 'Confirma presença em evento: $confirmarevento <n> sim/nao/talvez',
  run: (sock, msg, args) => frente6.confirmarevento(sock, msg, args),
};
