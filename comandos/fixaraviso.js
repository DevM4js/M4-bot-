// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'fixaraviso',
  aliases: [],
  description: 'Fixa um aviso pro grupo: $fixaraviso <texto> (só ADM)',
  run: (sock, msg, args) => frente6.fixaraviso(sock, msg, args),
};
