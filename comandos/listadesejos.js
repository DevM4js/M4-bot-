// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $listadesejos: Lista de desejos com preço: $listadesejos add <preço> <item> | lista
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'listadesejos', aliases: [], description: 'Lista de desejos com preço: $listadesejos add <preço> <item> | lista',
  async run(sock, msg, args) { return frente4.handlers.listadesejos(sock, msg, args); } };
