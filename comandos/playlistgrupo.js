// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $playlistgrupo: Playlist/fila de músicas do grupo: $playlistgrupo <música> | tocar <número>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'playlistgrupo', aliases: [], description: 'Playlist/fila de músicas do grupo: $playlistgrupo <música> | tocar <número>',
  async run(sock, msg, args) { return frente4.handlers.playlistgrupo(sock, msg, args); } };
