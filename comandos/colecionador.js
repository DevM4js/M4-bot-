// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $colecionador: Progresso da sua coleção de itens da loja
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'colecionador', aliases: [], description: 'Progresso da sua coleção de itens da loja',
  async run(sock, msg, args) { return frente4.handlers.colecionador(sock, msg, args); } };
