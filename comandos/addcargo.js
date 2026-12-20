// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'addcargo',
  aliases: [],
  description: 'Define cargo interno: $addcargo @pessoa <cargo> (só ADM)',
  run: (sock, msg, args) => frente6.addcargo(sock, msg, args),
};
