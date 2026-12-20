// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'tarefasgp',
  aliases: [],
  description: 'Lista de tarefas do grupo',
  run: (sock, msg, args) => frente6.tarefasgp(sock, msg, args),
};
