// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'campeonato', aliases: ['tabelacamp'], description: 'Tabela e jogos do campeonato do grupo',
  run: (sock, msg, args) => futebol.cmdCampeonato(sock, msg, args) };
