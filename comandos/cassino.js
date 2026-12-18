// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const cassino = require('../utils/cassino');
module.exports = { name: 'cassino', aliases: ['cassinom4', 'cacaniqhtml'], description: 'Cassino HTML jogável na tela: $cassino <valor> aposta moedas do RPG no caça-níquel',
  run: (sock, msg, args) => cassino.cmdCassino(sock, msg, args) };
