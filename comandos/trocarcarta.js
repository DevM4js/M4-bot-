// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'trocarcarta', aliases: ['trocarjogador'], description: 'Trocar carta com outro jogador: $trocarcarta Endrick @Eric Neymar (ele responde sim ou não)',
  run: (sock, msg, args) => futebol.cmdTrocarCarta(sock, msg, args) };
