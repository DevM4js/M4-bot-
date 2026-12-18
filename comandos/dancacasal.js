// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} puxou {alvo} pra pista e os dois dançaram juntinhos como casal de novela! 🕺💃",
 "A música imaginária começou e {eu} conduziu {alvo} numa dança cheia de charme. 🎶",
 "{eu} e {alvo} girando pela pista: sincronia perfeita, romance no ar e zero pisão no pé.",
 "Dança a dois aprovada! {eu} e {alvo} roubaram a cena do grupo inteiro. ✨"
];
module.exports = {
  name: 'dancacasal',
  aliases: [],
  description: "Dança romântica a dois (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `💃 *DANÇA A DOIS*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 A pista é de vocês: o grupo inteiro virou plateia agora.`;
    const ok = await enviarGifSfw(sock, msg, 'dance', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
