// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'setoresmeutime',
  aliases: [],
  description: 'Força por setor dos titulares do seu time',
  run: (sock, msg, args) => frente6.setoresmeutime(sock, msg, args),
};
