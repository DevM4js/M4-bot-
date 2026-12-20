// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'removerlinkgp',
  aliases: [],
  description: 'Remove link útil: $removerlinkgp <número> (só ADM)',
  run: (sock, msg, args) => frente6.removerlinkgp(sock, msg, args),
};
