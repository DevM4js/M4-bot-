// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $djfesta: Tocar como DJ em festa: paga alto, gasta muita energia
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'djfesta', aliases: [], description: 'Tocar como DJ em festa: paga alto, gasta muita energia',
  async run(sock, msg, args) { return frente4.handlers.djfesta(sock, msg, args); } };
