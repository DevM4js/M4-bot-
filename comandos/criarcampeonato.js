// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'criarcampeonato', aliases: [], description: 'ADM cria campeonato valendo taça: $criarcampeonato <nome do camp> <mata-mata|grupos|ida e volta>',
  run: (sock, msg, args) => futebol.cmdCriarCampeonato(sock, msg, args) };
