// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
 "{eu} respirou fundo e perdoou {alvo} de coração, com abraço apertado no final. 🕊️",
 "Tá perdoado(a)! {eu} deixou a mágoa de lado e abraçou {alvo} como nos velhos tempos. 🤗",
 "{eu} estendeu a mão pra {alvo}: sem rancor, sem mágoa, só amizade de novo. 💙",
 "Perdão concedido por {eu} a {alvo} — o grupo inteiro respirou aliviado. ✨"
];
module.exports = {
  name: 'perdoar',
  aliases: [],
  description: "Perdoar de coração (GIF)",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Alguém';
    const alvoInfo = await resolverAlvo(sock, msg, args, 'M4 BOT');
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)]
      .split('{eu}').join(eu).split('{alvo}').join(alvoInfo.texto);
    const texto = `🕊️ *PERDÃO*\n━━━━━━━━━━━━━━━\n${frase}\n\n💬 Paz selada: o passado ficou pra trás, o abraço prova isso.`;
    const ok = await enviarGifSfw(sock, msg, 'hug', texto, alvoInfo.mentions);
    if (!ok) {
      if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
      else await responder(sock, msg.key.remoteJid, msg, texto);
    }
  },
};
