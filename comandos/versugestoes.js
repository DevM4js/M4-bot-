// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'versugestoes',
  aliases: [],
  description: 'Lê a caixa de sugestões do grupo (só ADM)',
  run: (sock, msg, args) => frente6.versugestoes(sock, msg, args),
};
