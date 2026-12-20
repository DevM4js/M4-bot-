// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'concluitarefa',
  aliases: [],
  description: 'Marca tarefa como feita/não feita: $concluitarefa <número> (só ADM)',
  run: (sock, msg, args) => frente6.concluitarefa(sock, msg, args),
};
