// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "ATCHIM! {eu} espirrou tão forte perto de {alvo} que o grupo inteiro ouviu! 🤧",
 "{eu} tentou segurar, fez careta, mas o espirro saiu bem na direção de {alvo}. Saúde! 🧻",
 "Espirro nível terremoto: {eu} assustou {alvo} e metade do grupo de uma vez.",
 "{eu} espirrou três vezes seguidas e {alvo} já providenciou um lencinho imaginário. 🤲"
];
module.exports = {
  name: 'espirrar',
  aliases: [],
  description: "Espirro escandaloso (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `🤧 *ESPIRRO*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Saúde! E que ninguém estava bem na frente, por favor.`;
    const ok = await enviarGifSfw(sock, msg, 'cringe', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
