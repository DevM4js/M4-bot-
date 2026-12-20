// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'addtarefa',
  aliases: [],
  description: 'Adiciona tarefa: $addtarefa <tarefa> | <responsável> (só ADM)',
  run: (sock, msg, args) => frente6.addtarefa(sock, msg, args),
};
