// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} viu {alvo}, levou a mão na testa e desmaiou de tanta emoção! 🎭",
 "Não aguentou a pressão: {eu} desmaiou dramaticamente na frente de {alvo}. 😵",
 "{eu} fez cena de novela e caiu desmaiado(a) esperando {alvo} segurar. Será que segura?",
 "Desmaio teatral executado por {eu} — {alvo}, a responsabilidade de socorrer é sua! 🚑"
];
module.exports = {
  name: 'desmaiar',
  aliases: [],
  description: "Desmaiar de emoção/susto (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `😵 *DESMAIO DRAMÁTICO*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Drama nível novela das nove: alguém traz um copo d'água!`;
    const ok = await enviarGifSfw(sock, msg, 'kill', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
