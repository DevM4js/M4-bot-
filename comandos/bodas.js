// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $bodas: Nome das bodas e tempo de casamento
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'bodas', aliases: [], description: 'Nome das bodas e tempo de casamento',
  async run(sock, msg, args) { return frente4.handlers.bodas(sock, msg, args); } };
