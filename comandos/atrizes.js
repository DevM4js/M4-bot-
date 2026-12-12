// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const config = require('../config');
const { textoAtrizes } = require('../utils/adultas');
const { travaVip18 } = require('../utils/grupo');

module.exports = {
  name: 'atrizes',
  aliases: ['atriz'],
  description: '⭐ Lista completa de atrizes +18 para usar com $porn',
  async run(sock, msg) { if (await travaVip18(sock, msg, 'atrizes')) return;
    await responder(sock, msg.key.remoteJid, msg, textoAtrizes(config.prefix || '$'));
  },
};
