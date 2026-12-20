// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $armazem: Armazém pra guardar itens fora da mochila
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'armazem', aliases: [], description: 'Armazém pra guardar itens fora da mochila',
  async run(sock, msg, args) { return frente4.handlers.armazem(sock, msg, args); } };
