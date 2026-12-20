// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'veteranosgp',
  aliases: [],
  description: 'Membros mais antigos registrados do grupo (só ADM)',
  run: (sock, msg, args) => frente6.veteranosgp(sock, msg, args),
};
