// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} entrou na frente de {alvo} como escudo humano: ninguém encosta! 🛡️",
 "Pode vir o que for: {eu} protege {alvo} com unhas, dentes e muito carinho. 💪",
 "{eu} abraçou {alvo} de forma protetora, como quem diz 'comigo você está seguro(a)'. 🤗",
 "Proteção nível máximo: {eu} virou guarda-costas oficial de {alvo}. 🕶️"
];
module.exports = {
  name: 'proteger',
  aliases: [],
  description: "Proteger alguém de tudo (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `🛡️ *PROTEÇÃO*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Escudo humano ativado: ninguém mexe com quem está protegido.`;
    const ok = await enviarGifSfw(sock, msg, 'hug', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
