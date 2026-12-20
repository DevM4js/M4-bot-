// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'fimdesemana',
  aliases: [],
  description: 'Quantos dias faltam pro fim de semana',
  run: (sock, msg, args) => frente6.fimdesemana(sock, msg, args),
};
