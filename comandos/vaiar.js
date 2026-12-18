// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "BUUU! {eu} vaiou {alvo} de brincadeira, com direito a polegar pra baixo. 👎",
 "{eu} soltou aquela vaia zoando {alvo} — mas é implicância de quem gosta. 😜",
 "A plateia imaginária de {eu} vaiou {alvo} depois daquela piada sem graça. 🍅",
 "{eu} vaiou, riu e já pediu desculpa: a zoeira com {alvo} é só carinho disfarçado."
];
module.exports = {
  name: 'vaiar',
  aliases: [],
  description: "Vaiar de brincadeira (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `👎 *VAIA*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Vaia de zoeira, viu? No fundo é tudo amor e implicância.`;
    const ok = await enviarGifSfw(sock, msg, 'slap', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
