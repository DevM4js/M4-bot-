// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'semanadoano',
  aliases: [],
  description: 'Semana do ano, trimestre e dias pra virada',
  run: (sock, msg, args) => frente6.semanadoano(sock, msg, args),
};
