// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "Tcharam! {eu} apareceu do nada na frente de {alvo} com pose de estrela! 🌟",
 "{eu} surgiu de repente, acenando pra {alvo} como se nada tivesse acontecido. 👋",
 "De onde veio? Ninguém sabe. Mas {eu} apareceu e assustou {alvo} de leve. 😲",
 "Entrada triunfal: {eu} materializou na frente de {alvo} com direito a confete imaginário. 🎊"
];
module.exports = {
  name: 'aparecer',
  aliases: [],
  description: "Aparecer do nada (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `✨ *APARECER*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Entrada triunfal: aplausos, por favor, que a estrela chegou.`;
    const ok = await enviarGifSfw(sock, msg, 'wave', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
