// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'tirarfixado',
  aliases: [],
  description: 'Tira o aviso fixado do grupo (só ADM)',
  run: (sock, msg, args) => frente6.tirarfixado(sock, msg, args),
};
