// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} esperou o momento certo e contra-atacou {alvo} na maior zoeira! ⚔️",
 "Achou que ia ficar por isso mesmo? {eu} revidou contra {alvo} com estilo. 😤",
 "Contra-ataque surpresa: {eu} virou o jogo e deixou {alvo} sem reação. 💥",
 "{eu} bloqueou, girou e contra-atacou {alvo} como herói de anime. Dano: só no orgulho. 🍥"
];
module.exports = {
  name: 'contraatacar',
  aliases: [],
  description: "Contra-atacar na zoeira (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `⚔️ *CONTRA-ATAQUE*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Contra-ataque de brincadeira: dano zero, risada garantida.`;
    const ok = await enviarGifSfw(sock, msg, 'kick', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
