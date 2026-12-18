// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} chegou de mansinho e deu um beijo estalado na bochecha de {alvo}! 💋",
 "Smack! {eu} plantou um beijo na bochecha de {alvo} sem pedir licença. 😳",
 "{eu} deu aquele beijo de bochecha em {alvo} que deixa a pessoa sem graça na hora.",
 "Beijo na bochecha entregue: {eu} → {alvo}, com direito a sorrisinho bobo depois. 🥰"
];
module.exports = {
  name: 'beijobochecha',
  aliases: [],
  description: "Beijo carinhoso na bochecha (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `😘 *BEIJO NA BOCHECHA*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Carinho aprovado: bochecha corada é efeito colateral esperado.`;
    const ok = await enviarGifSfw(sock, msg, 'kiss', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
