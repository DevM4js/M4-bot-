// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $carona: Mural de caronas: $carona oferecer/pedir <destino e horário>
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'carona', aliases: [], description: 'Mural de caronas: $carona oferecer/pedir <destino e horário>',
  async run(sock, msg, args) { return frente4.handlers.carona(sock, msg, args); } };
