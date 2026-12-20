// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'addlinkgp',
  aliases: [],
  description: 'Adiciona link útil: $addlinkgp nome | https://... (só ADM)',
  run: (sock, msg, args) => frente6.addlinkgp(sock, msg, args),
};
