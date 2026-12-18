// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} montou torcida organizada pra {alvo}: bandeira, grito e muita fé! 📣",
 "Vai, {alvo}, vai! {eu} está torcendo com toda a força do pulmão. 💪",
 "{eu} vestiu a camisa e virou torcedor(a) oficial de {alvo}. Hoje é dia de vitória! 🏆",
 "A torcida de {eu} por {alvo} é tão forte que o adversário já ficou com medo. 🔥"
];
module.exports = {
  name: 'torcer',
  aliases: [],
  description: "Torcer por alguém (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `📣 *TORCIDA*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Torcida organizada de uma pessoa só, mas com coração de estádio.`;
    const ok = await enviarGifSfw(sock, msg, 'happy', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
