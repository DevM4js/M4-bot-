// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'perfiltime', aliases: ['titulostime'], description: 'Perfil do time: títulos, troféus, vitórias e história ($perfiltime ou $perfiltime @pessoa)',
  run: (sock, msg, args) => futebol.cmdPerfilTime(sock, msg, args) };
