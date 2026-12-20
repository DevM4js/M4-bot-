// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'posicoesfut',
  aliases: [],
  description: 'Função de cada posição: $posicoesfut [gol/zag/le/ld/vol/mc/mei/pe/pd/ca]',
  run: (sock, msg, args) => frente6.posicoesfut(sock, msg, args),
};
