// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} agradeceu {alvo} com um abraço apertado e um sorriso de orelha a orelha! 🙏",
 "Obrigado(a) de coração! {eu} fez questão de agradecer {alvo} na frente de todo mundo. 💖",
 "{eu} reconheceu a ajuda de {alvo} e retribuiu com carinho e gratidão de verdade.",
 "Gratidão oficial: {eu} declarou que {alvo} é uma das melhores pessoas do grupo. 🏅"
];
module.exports = {
  name: 'agradecer',
  aliases: [],
  description: "Agradecer com carinho (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `🙏 *AGRADECIMENTO*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Gratidão registrada: quem agradece, merece o dobro de volta.`;
    const ok = await enviarGifSfw(sock, msg, 'hug', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
