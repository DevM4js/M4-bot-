// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} pegou {alvo} pela mão e girou, girou, girou até o mundo virar carrossel! 🎠",
 "Gira, gira, gira! {eu} rodou {alvo} tantas vezes que até as paredes ficaram tontas.",
 "{eu} fez {alvo} dar voltas igual pião de festa junina. Segura que lá vem tontura! 😵‍💫",
 "Rodopio completo: {alvo} saiu do giro vendo estrelinhas graças a {eu}. ⭐"
];
module.exports = {
  name: 'girar',
  aliases: [],
  description: "Girar a pessoa até ficar tonta (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `🌀 *GIRAR*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Se ficar tonto, a culpa é da gravidade, não de quem girou.`;
    const ok = await enviarGifSfw(sock, msg, 'dance', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
