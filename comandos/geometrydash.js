// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const geometrydash = require('../utils/geometrydash');
module.exports = { name: 'geometrydash', aliases: ['gdash', 'cubodash'], description: 'Geometry Dash HTML na tela: cubo correndo, pula no toque e desvia dos espinhos',
  run: (sock, msg, args) => geometrydash.cmdGeometryDash(sock, msg, args) };
