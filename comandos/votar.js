// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const eleicao = require('../utils/eleicao');
module.exports = { name: 'votar', aliases: ['voto'], description: 'Vota na eleição do grupo: $votar <número do candidato> ou manda só o número no grupo',
  run: (sock, msg, args) => eleicao.cmdVotar(sock, msg, args) };
