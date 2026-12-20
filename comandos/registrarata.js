// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'registrarata',
  aliases: [],
  description: 'Registra a ata do grupo: $registrarata <resumo> (só ADM)',
  run: (sock, msg, args) => frente6.registrarata(sock, msg, args),
};
