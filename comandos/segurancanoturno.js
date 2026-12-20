// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $segurancanoturno: Segurança noturno: paga bem, risco de se machucar
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'segurancanoturno', aliases: [], description: 'Segurança noturno: paga bem, risco de se machucar',
  async run(sock, msg, args) { return frente4.handlers.segurancanoturno(sock, msg, args); } };
