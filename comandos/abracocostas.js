// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} apareceu por trás e abraçou {alvo} de surpresa, apertando bem forte! 🫂",
 "Surpresa! {eu} envolveu {alvo} num abraço por trás daqueles que aquecem o coração.",
 "{eu} grudou nas costas de {alvo} num abraço carinhoso que não quer soltar nunca.",
 "Abraço surpresa executado: {eu} capturou {alvo} e não pretende devolver tão cedo. 💞"
];
module.exports = {
  name: 'abracocostas',
  aliases: [],
  description: "Abraço surpresa por trás (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `🤗 *ABRAÇO POR TRÁS*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Ataque de carinho pelas costas: impossível escapar, nem tente.`;
    const ok = await enviarGifSfw(sock, msg, 'hug', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
