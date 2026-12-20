// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $escalagrupo: Escala de turnos do grupo: $escalagrupo add <nome> <dia> <turno> | lista
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'escalagrupo', aliases: [], description: 'Escala de turnos do grupo: $escalagrupo add <nome> <dia> <turno> | lista',
  async run(sock, msg, args) { return frente4.handlers.escalagrupo(sock, msg, args); } };
