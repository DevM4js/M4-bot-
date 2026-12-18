// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const eleicao = require('../utils/eleicao');
module.exports = { name: 'escolhernumero', aliases: ['meunumero'], description: 'Candidato da eleição escolhe o número dele (dois dígitos): $escolhernumero 22',
  run: (sock, msg, args) => eleicao.cmdEscolherNumero(sock, msg, args) };
