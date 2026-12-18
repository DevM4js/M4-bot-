// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { enviarVideo18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');

const TERMOS = [
  'amateur',
  'amateur couple',
  'homemade amateur',
  'real amateur',
  'amateur girl',
  'amateur homemade',
];

module.exports = {
  name: 'amadora',
  aliases: ['amador', 'packvideo'],
  description: '+18 Vídeo amador público de pessoa comum',
  async run(sock, msg, args) { if (await travaVip18(sock, msg, 'amadora')) return;
    const extra = (args || []).join(' ').trim();
    const termo = extra ? `${extra} amateur` : vida.sorteia(TERMOS);
    await responder(sock, msg.key.remoteJid, msg, vida.espera('seu vídeo amador'));
    await enviarVideo18(sock, msg, {
      termo,
      catWaifu: 'waifu',
      nomeBusca: extra || 'amadora',
      termos: extra ? [termo, `${extra} homemade`, `${extra} nude`] : TERMOS,
    });
  },
};
