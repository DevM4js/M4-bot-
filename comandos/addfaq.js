// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'addfaq',
  aliases: [],
  description: 'Cadastra pergunta no FAQ: $addfaq pergunta | resposta (só ADM)',
  run: (sock, msg, args) => frente6.addfaq(sock, msg, args),
};
