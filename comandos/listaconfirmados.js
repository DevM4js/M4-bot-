// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'listaconfirmados',
  aliases: [],
  description: 'Quem confirmou no evento: $listaconfirmados <número>',
  run: (sock, msg, args) => frente6.listaconfirmados(sock, msg, args),
};
