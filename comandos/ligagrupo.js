// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'ligagrupo', aliases: ['ligagp'], description: 'Liga do grupo estilo Brasileirão: $ligagrupo criar/entrar/iniciar/rodada/tabela',
  run: (sock, msg, args) => futebol.cmdLigaGrupo(sock, msg, args) };
