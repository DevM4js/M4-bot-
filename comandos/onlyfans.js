// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const config = require('../config');
const vida = require('../utils/vida');
const { enviarVideo18 } = require('../utils/nsfw');
const { textoOnlyFans } = require('../utils/adultas');
const { travaVip18 } = require('../utils/grupo');

module.exports = {
  name: 'onlyfans',
  aliases: ['of', 'packonlyfans'],
  description: '+18 Criadoras famosas de OnlyFans: lista ou busca mídia pública',
  async run(sock, msg, args) { if (await travaVip18(sock, msg, 'onlyfans')) return;
    const nome = (args || []).join(' ').trim();
    if (!nome) {
      await responder(sock, msg.key.remoteJid, msg, textoOnlyFans(config.prefix || '$'));
      return;
    }
    await responder(sock, msg.key.remoteJid, msg, vida.espera('seu pack'));
    await enviarVideo18(sock, msg, {
      termo: `${nome} onlyfans`,
      catWaifu: 'waifu',
      nomeBusca: nome,
      termos: [`${nome} onlyfans`, nome, `${nome} nude`, `${nome} sex`, `${nome} blowjob`],
    });
  },
};
