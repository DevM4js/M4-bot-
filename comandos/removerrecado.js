// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'removerrecado',
  aliases: [],
  description: 'Remove um recado do mural: $removerrecado <número> (só ADM)',
  run: (sock, msg, args) => frente6.removerrecado(sock, msg, args),
};
