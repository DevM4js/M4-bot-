// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'buscarposicaofut',
  aliases: [],
  description: 'Busca por posição: $buscarposicaofut <GOL/DEF/MEI/ATA> [overall mínimo]',
  run: (sock, msg, args) => frente6.buscarposicaofut(sock, msg, args),
};
