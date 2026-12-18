// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} soltou um bocejo tão grande que {alvo} bocejou junto sem nem perceber! 🥱",
 "O sono bateu: {eu} bocejou olhando pra {alvo} e o contágio foi instantâneo. 😴",
 "{eu} abriu a boca num bocejo de leão e {alvo} não resistiu: bocejou também.",
 "Bocejo em cadeia iniciado por {eu}: {alvo} foi a primeira vítima do soninho. 💤"
];
module.exports = {
  name: 'bocejar',
  aliases: [],
  description: "Bocejo que contagia todo mundo (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `🥱 *BOCEJO CONTAGIOSO*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Cuidado: bocejo é contagioso, o grupo inteiro vai bocejar agora.`;
    const ok = await enviarGifSfw(sock, msg, 'smile', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
