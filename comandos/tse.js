// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const eleicao = require('../utils/eleicao');
module.exports = { name: 'tse', aliases: ['apuracaoaovivo', 'eleicoes'], description: 'TSE do grupo: apuração ao vivo da eleição com votos e porcentagem, estilo TV',
  run: (sock, msg, args) => eleicao.cmdTse(sock, msg, args) };
