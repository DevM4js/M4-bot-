// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const config = require('../config');
const vida = require('../utils/vida');
const { version } = require('../package.json');

module.exports = {
  name: 'info',
  aliases: ['botinfo', 'sobre'],
  description: 'Informações do bot',
  async run(sock, msg) {
    await responder(sock, msg.key.remoteJid, msg, [
      `🤖 *${config.botName}* — v${version}`,
      vida.SEP,
      `👑 Criado por ${config.author} (${config.nickname})`,
      `⌨️ Prefixo: ${config.prefix}`,
      '⚙️ Node.js + Baileys',
      vida.SEP,
      `${config.prefix}menu pra ver tudo que eu faço 😄`,
    ].join('\n'));
  },
};
