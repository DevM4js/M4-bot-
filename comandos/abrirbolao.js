// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'abrirbolao',
  aliases: [],
  description: 'Abre bolão do grupo: $abrirbolao <jogo> (só ADM)',
  run: (sock, msg, args) => frente6.abrirbolao(sock, msg, args),
};
