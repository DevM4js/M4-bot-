// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} pegou a mão de {alvo} com todo o respeito e deu um beijo digno de filme de época! 🎩",
 "Com uma reverência exagerada, {eu} beijou a mão de {alvo} como se fosse realeza. 👑",
 "{eu} fez questão de beijar a mão de {alvo} no melhor estilo cavalheiro antigo. 🌹",
 "Que elegância! {eu} beijou a mão de {alvo} e ainda fez pose pra foto imaginária. 📸"
];
module.exports = {
  name: 'beijomao',
  aliases: [],
  description: "Beijo cavalheiro na mão (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `🤲 *BEIJO NA MÃO*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Modo cavalheiro ativado: postura, reverência e zero vergonha.`;
    const ok = await enviarGifSfw(sock, msg, 'kiss', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
