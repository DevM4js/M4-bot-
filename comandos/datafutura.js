// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'datafutura',
  aliases: [],
  description: 'Data daqui a X dias: $datafutura <dd/mm/aaaa> <dias>',
  run: (sock, msg, args) => frente6.datafutura(sock, msg, args),
};
