// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $beber @pessoa: interacao de brincadeira com mencao de verdade.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
  '🍻 Você chamou {alvo} pra tomar uma gelada! O brinde é por sua conta, hein? 😄',
  '🥤 Você ofereceu um suquinho pra {alvo}. Hidratação em dia! 💧',
  '☕ Você chamou {alvo} pra um café. Conversa boa garantida!',
  '🧃 Você dividiu o refrigerante com {alvo}. Amizade de verdade!',
];
module.exports = { name: 'beber', aliases: ['bebendo','tomaruma'], description: 'Interacao $beber @pessoa',
 async run(sock, msg, args) {
  const alvoInfo = await resolverAlvo(sock, msg, args, 'a galera');
  const texto = vida.sorteia(FRASES).replaceAll('{alvo}', alvoInfo.texto);
  await sock.sendMessage(msg.key.remoteJid, { text: texto, ...(alvoInfo.mentions.length ? { mentions: alvoInfo.mentions } : {}) }, { quoted: msg });
 } };
