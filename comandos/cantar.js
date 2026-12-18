// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $cantar @pessoa: interacao de brincadeira com mencao de verdade.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
  '🎤 Você chamou {alvo} pra cantar junto! Solta a voz, dupla! 🎶',
  '🎵 Você dedicou uma música pra {alvo}. Que romântico! 💖',
  '🎤 Karaokê aberto: você e {alvo} no palco! A plateia vai à loucura! 👏',
  '🎶 Você cantou parabéns pra {alvo} desafinando com amor! 🎂',
];
module.exports = { name: 'cantar', aliases: ['cantando'], description: 'Interacao $cantar @pessoa',
 async run(sock, msg, args) {
  const alvoInfo = await resolverAlvo(sock, msg, args, 'a galera');
  const texto = vida.sorteia(FRASES).replaceAll('{alvo}', alvoInfo.texto);
  await sock.sendMessage(msg.key.remoteJid, { text: texto, ...(alvoInfo.mentions.length ? { mentions: alvoInfo.mentions } : {}) }, { quoted: msg });
 } };
