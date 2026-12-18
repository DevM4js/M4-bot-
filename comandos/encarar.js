// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} encarou {alvo} sem piscar: começou o duelo de olhares mais tenso do grupo! 👀",
 "Olho no olho: {eu} e {alvo} travados num encarada que ninguém ousa interromper.",
 "{eu} fixou o olhar em {alvo} com cara de quem não vai recuar nunca. 😤",
 "A encarada de {eu} foi tão intensa que {alvo} quase piscou primeiro. Quase! 💥"
];
module.exports = {
  name: 'encarar',
  aliases: [],
  description: "Encarar sem piscar (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `👀 *DUELO DE OLHARES*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Quem piscar primeiro perde — e paga o lanche do grupo.`;
    const ok = await enviarGifSfw(sock, msg, 'smug', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
