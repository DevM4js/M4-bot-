// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "Fiu fiu! {eu} assobiou pra {alvo} com aquele olhar de quem sabe o que faz. 😏",
 "{eu} soltou um assobio melodioso e {alvo} olhou na hora, curioso(a). 🎵",
 "Assobio de paquera detectado: {eu} chamando a atenção de {alvo} sem dizer uma palavra.",
 "{eu} assobiou a musiquinha e piscou pra {alvo}. O clima esquentou no grupo! 🔥"
];
module.exports = {
  name: 'assobiar',
  aliases: [],
  description: "Assobiar pra chamar atenção (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `🎶 *ASSOBIO*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Assobio afinado: se não olhar agora, não olha nunca mais.`;
    const ok = await enviarGifSfw(sock, msg, 'wink', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
