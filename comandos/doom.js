// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const doom = require('../utils/doom');
module.exports = { name: 'doom', aliases: ['doomfps', 'fpsdoom'], description: 'DOOM HTML na tela: tiro em primeira pessoa, anda e atira nos demônios',
  run: (sock, msg, args) => doom.cmdDoom(sock, msg, args) };
