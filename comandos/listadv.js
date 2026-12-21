// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $listadv — quem tem advertência no grupo (só ADM/dono).
// Mesmo painel do $adv lista, com nome/menção de verdade.
const adv = require('./adv');
module.exports = {
  name: 'listadv',
  aliases: ['advs', 'listaadv'],
  description: 'Lista as advertências do grupo (só ADM)',
  async run(sock, msg, args) { await adv.run(sock, msg, ['lista']); },
};
