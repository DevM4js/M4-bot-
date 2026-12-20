// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $precosmercado: Preço do dia dos materiais (muda todo dia)
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'precosmercado', aliases: [], description: 'Preço do dia dos materiais (muda todo dia)',
  async run(sock, msg, args) { return frente4.handlers.precosmercado(sock, msg, args); } };
