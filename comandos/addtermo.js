// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'addtermo',
  aliases: [],
  description: 'Adiciona termo no glossário: $addtermo termo | significado (só ADM)',
  run: (sock, msg, args) => frente6.addtermo(sock, msg, args),
};
