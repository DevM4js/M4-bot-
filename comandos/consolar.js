// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} percebeu {alvo} tristinho(a) e ofereceu ombro, abraço e palavras de conforto. 🫂",
 "Vem cá, {alvo}. {eu} consolou com carinho até o sorriso voltar ao rosto. 🌈",
 "{eu} fez cafuné, ouviu o desabafo e garantiu pra {alvo}: vai ficar tudo bem. 💙",
 "Consolo entregue por {eu}: {alvo} já está se sentindo melhor só de ter companhia. ☀️"
];
module.exports = {
  name: 'consolar',
  aliases: [],
  description: "Consolar quem está triste (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `🫂 *CONSOLO*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Chora no ombro, desabafa sem pressa: aqui tem colo de sobra.`;
    const ok = await enviarGifSfw(sock, msg, 'pat', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
