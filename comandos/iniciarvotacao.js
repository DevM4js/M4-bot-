// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const eleicao = require('../utils/eleicao');
module.exports = { name: 'iniciarvotacao', aliases: ['iniciareleicao', 'eleicao'], description: 'Eleição no grupo (só ADM inicia): $iniciarvotacao @Alex @Eric convida, cada um escolhe o número com $escolhernumero, vota mandando o número',
  run: (sock, msg, args) => eleicao.cmdIniciarVotacao(sock, msg, args) };
