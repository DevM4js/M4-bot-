// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $passarinhar: Observar aves e completar o álbum de espécies
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'passarinhar', aliases: [], description: 'Observar aves e completar o álbum de espécies',
  async run(sock, msg, args) { return frente4.handlers.passarinhar(sock, msg, args); } };
