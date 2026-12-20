// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $veterinario: Veterinário: restaura a saúde do pet por 60 moedas
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'veterinario', aliases: [], description: 'Veterinário: restaura a saúde do pet por 60 moedas',
  async run(sock, msg, args) { return frente4.handlers.veterinario(sock, msg, args); } };
