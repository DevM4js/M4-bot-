// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $amigooculto: Amigo oculto com sorteio secreto no PV: $amigooculto iniciar/entrar/sortear
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'amigooculto', aliases: [], description: 'Amigo oculto com sorteio secreto no PV: $amigooculto iniciar/entrar/sortear',
  async run(sock, msg, args) { return frente4.handlers.amigooculto(sock, msg, args); } };
