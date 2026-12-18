// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} se esquivou do ataque de {alvo} em câmera lenta, estilo Matrix! 🕶️",
 "Errou! {eu} desviou no último segundo e deixou {alvo} batendo no ar. 💨",
 "Reflexo absurdo: {eu} esquivou de {alvo} com uma cambalhota digna de filme de ação. 🎬",
 "{eu} sumiu da frente de {alvo} num piscar de olhos. Tenta de novo, vai! 😎"
];
module.exports = {
  name: 'esquivar',
  aliases: [],
  description: "Esquivar estilo Matrix (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `💨 *ESQUIVA*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Reflexo de ninja: nem o vento conseguiu encostar.`;
    const ok = await enviarGifSfw(sock, msg, 'yeet', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
