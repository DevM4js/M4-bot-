// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'abrirvotacao',
  aliases: [],
  description: 'Abre votação com contagem: $abrirvotacao pergunta | opção1 | opção2 (só ADM)',
  run: (sock, msg, args) => frente6.abrirvotacao(sock, msg, args),
};
