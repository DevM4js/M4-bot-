// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'limparsugestoes',
  aliases: [],
  description: 'Limpa a caixa de sugestões (só ADM)',
  run: (sock, msg, args) => frente6.limparsugestoes(sock, msg, args),
};
