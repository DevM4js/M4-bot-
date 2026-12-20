// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $eventogrupo: Evento do grupo com confirmação: $eventogrupo criar <dd/mm> <nome> | confirmar
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'eventogrupo', aliases: [], description: 'Evento do grupo com confirmação: $eventogrupo criar <dd/mm> <nome> | confirmar',
  async run(sock, msg, args) { return frente4.handlers.eventogrupo(sock, msg, args); } };
