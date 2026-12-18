// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "PUF! {eu} sumiu numa nuvem de fumaça bem na frente de {alvo}! 🎩✨",
 "{eu} estalou os dedos e desapareceu, deixando {alvo} olhando pro nada, confuso(a).",
 "Cadê {eu}? Sumiu! {alvo} procurou em todo lugar e não achou nem a sombra. 🔍",
 "{eu} fez o truque do desaparecimento e deixou {alvo} de boca aberta. 🪄"
];
module.exports = {
  name: 'sumir',
  aliases: [],
  description: "Sumir como mágica (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `💨 *SUMIR*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Truque de mágica aprovado: nem o FBI encontra agora.`;
    const ok = await enviarGifSfw(sock, msg, 'yeet', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
