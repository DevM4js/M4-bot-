// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $torreinfinita: Torre infinita: sobe andares lutando, recorde e prêmio
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'torreinfinita', aliases: [], description: 'Torre infinita: sobe andares lutando, recorde e prêmio',
  async run(sock, msg, args) { return frente4.handlers.torreinfinita(sock, msg, args); } };
