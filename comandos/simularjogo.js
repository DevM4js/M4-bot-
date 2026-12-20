// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'simularjogo',
  aliases: [],
  description: 'Simula um jogo de brincadeira: $simularjogo TimeA x TimeB',
  run: (sock, msg, args) => frente6.simularjogo(sock, msg, args),
};
