// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const eleicao = require('../utils/eleicao');
module.exports = { name: 'apuracao', aliases: ['apurar'], description: 'Fecha a votação, mostra a apuração com gráfico e promove o vencedor a ADM do grupo (só ADM)',
  run: (sock, msg, args) => eleicao.cmdApuracao(sock, msg, args) };
