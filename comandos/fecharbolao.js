// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'fecharbolao',
  aliases: [],
  description: 'Fecha os palpites do bolão (só ADM)',
  run: (sock, msg, args) => frente6.fecharbolao(sock, msg, args),
};
