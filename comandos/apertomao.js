// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} estendeu a mão e cumprimentou {alvo} com um aperto firme de respeito! 🤝",
 "Negócio fechado: {eu} e {alvo} apertaram as mãos como dois sócios de sucesso. 💼",
 "{eu} apertou a mão de {alvo} com tanta confiança que até o grupo sentiu a energia.",
 "Aperto de mão oficial entre {eu} e {alvo}: parceria selada com sucesso! ✅"
];
module.exports = {
  name: 'apertomao',
  aliases: [],
  description: "Aperto de mão de respeito (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `🤝 *APERTO DE MÃO*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Acordo selado! Agora não tem como voltar atrás, hein.`;
    const ok = await enviarGifSfw(sock, msg, 'highfive', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
