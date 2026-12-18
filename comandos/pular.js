// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} começou a pular de alegria e chamou {alvo} pra pular junto! 🎉",
 "Pula, pula, pula! {eu} e {alvo} comemorando como se tivessem ganhado na loteria. 🍀",
 "A felicidade bateu forte: {eu} saiu pulando e arrastou {alvo} pra festa.",
 "{eu} e {alvo} pulando de alegria sem motivo nenhum — os melhores motivos são assim. 😄"
];
module.exports = {
  name: 'pular',
  aliases: [],
  description: "Pular de alegria junto (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `🤸 *PULAR DE ALEGRIA*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Energia contagiante: quem olhar também vai querer pular.`;
    const ok = await enviarGifSfw(sock, msg, 'happy', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
