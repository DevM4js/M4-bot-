// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const novos3 = require('../utils/novos3');

module.exports = {
  name: 'facebook',
  aliases: [],
  description: 'Baixa vídeo do Facebook pelo link',
  run: (sock, msg, args) => novos3.baixar(sock, msg, args, "o Facebook"),
};
