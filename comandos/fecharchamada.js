// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'fecharchamada',
  aliases: [],
  description: 'Fecha a chamada e mostra o resumo (só ADM)',
  run: (sock, msg, args) => frente6.fecharchamada(sock, msg, args),
};
