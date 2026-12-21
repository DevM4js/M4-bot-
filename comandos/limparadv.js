// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $limparadv @pessoa — mesmo que $tiraradv (só ADM/dono).
const rmadv = require('./rmadv');
module.exports = {
  name: 'limparadv',
  aliases: ['zeraradv'],
  description: 'Limpa as advertências de uma pessoa: $limparadv @pessoa (só ADM)',
  async run(sock, msg, args) { await rmadv.run(sock, msg, args || []); },
};
