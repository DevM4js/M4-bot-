// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'meustickets',
  aliases: [],
  description: 'Seus tickets de suporte e as respostas',
  run: (sock, msg, args) => frente6.meustickets(sock, msg, args),
};
