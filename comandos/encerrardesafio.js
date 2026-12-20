// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'encerrardesafio',
  aliases: [],
  description: 'Encerra o desafio atual do grupo (só ADM)',
  run: (sock, msg, args) => frente6.encerrardesafio(sock, msg, args),
};
