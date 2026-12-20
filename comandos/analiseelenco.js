// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'analiseelenco',
  aliases: [],
  description: 'Análise do seu elenco: setor forte, fraco e craque',
  run: (sock, msg, args) => frente6.analiseelenco(sock, msg, args),
};
