// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $programadorfreela: Freela de programação (nível 5+): paga alto, cliente pode segurar parte
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'programadorfreela', aliases: [], description: 'Freela de programação (nível 5+): paga alto, cliente pode segurar parte',
  async run(sock, msg, args) { return frente4.handlers.programadorfreela(sock, msg, args); } };
