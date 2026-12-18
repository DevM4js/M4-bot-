// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const sonic = require('../utils/sonic');
module.exports = { name: 'sonic', aliases: ['sonicdash', 'ourico'], description: 'Jogo do Sonic HTML na tela: corre, pula e coleta anéis',
  run: (sock, msg, args) => sonic.cmdSonic(sock, msg, args) };
