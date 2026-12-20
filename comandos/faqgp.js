// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'faqgp',
  aliases: [],
  description: 'FAQ do grupo: $faqgp [palavra da pergunta]',
  run: (sock, msg, args) => frente6.faqgp(sock, msg, args),
};
