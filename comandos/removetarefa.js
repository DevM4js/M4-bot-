// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'removetarefa',
  aliases: [],
  description: 'Remove uma tarefa: $removetarefa <número> (só ADM)',
  run: (sock, msg, args) => frente6.removetarefa(sock, msg, args),
};
