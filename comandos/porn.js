// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const config = require('../config');
const { enviarVideo18 } = require('../utils/nsfw');
const { textoAtrizes } = require('../utils/adultas');
const { travaVip18 } = require('../utils/grupo');

module.exports = {
  name: 'porn',
  aliases: ['porno'],
  description: '+18 👑 VIP Busca vídeo adulto por atriz ou termo',
  async run(sock, msg, args) {
    // Menu +18 inteiro é VIP: quem não é VIP/dono recebe o cadeado,
    // sem mídia e sem espera.
    if (await travaVip18(sock, msg, 'porn')) return;
    const termo = (args || []).join(' ').trim();

    // Sem argumento, mostra a lista de atrizes pra escolher.
    if (!termo) {
      await responder(sock, msg.key.remoteJid, msg, textoAtrizes(config.prefix || '$'));
      return;
    }

    await responder(sock, msg.key.remoteJid, msg, vida.espera('seu vídeo'));
    await enviarVideo18(sock, msg, { termo, catWaifu: 'waifu', nomeBusca: termo, termos: [termo, termo+' sex', termo+' blowjob', termo+' nude', termo+' onlyfans', termo+' hardcore', termo+' anal', termo+' riding', termo+' doggy', termo+' cumshot', termo+' pov', termo+' homemade'] });
  },
};
