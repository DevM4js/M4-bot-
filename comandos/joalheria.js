// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $joalheria: Joalheria: 2 ouro + 1 esmeralda vira anel da sorte
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'joalheria', aliases: [], description: 'Joalheria: 2 ouro + 1 esmeralda vira anel da sorte',
  async run(sock, msg, args) { return frente4.handlers.joalheria(sock, msg, args); } };
