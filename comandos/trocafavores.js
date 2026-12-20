// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $trocafavores: Troca de favores do grupo: $trocafavores ofereco/preciso <texto>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'trocafavores', aliases: [], description: 'Troca de favores do grupo: $trocafavores ofereco/preciso <texto>',
  async run(sock, msg, args) { return frente4.handlers.trocafavores(sock, msg, args); } };
