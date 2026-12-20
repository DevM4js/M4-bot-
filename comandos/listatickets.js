// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'listatickets',
  aliases: [],
  description: 'Lista os tickets de suporte abertos (só ADM)',
  run: (sock, msg, args) => frente6.listatickets(sock, msg, args),
};
