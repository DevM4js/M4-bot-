// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'resultadobolao',
  aliases: [],
  description: 'Lança o placar final e pontua o bolão: $resultadobolao <placar> (só ADM)',
  run: (sock, msg, args) => frente6.resultadobolao(sock, msg, args),
};
