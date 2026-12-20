// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $revisaocarro: Revisão do carro: menos chance de quebrar
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'revisaocarro', aliases: [], description: 'Revisão do carro: menos chance de quebrar',
  async run(sock, msg, args) { return frente4.handlers.revisaocarro(sock, msg, args); } };
