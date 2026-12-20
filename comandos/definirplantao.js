// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'definirplantao',
  aliases: [],
  description: 'Define a escala de plantão: $definirplantao <escala> (só ADM)',
  run: (sock, msg, args) => frente6.definirplantao(sock, msg, args),
};
