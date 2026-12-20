// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'formacoesfut',
  aliases: [],
  description: 'Formações explicadas: $formacoesfut [433/442/352/4231/343/541]',
  run: (sock, msg, args) => frente6.formacoesfut(sock, msg, args),
};
