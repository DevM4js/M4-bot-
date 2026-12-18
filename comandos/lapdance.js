// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases = ["{{alvo}} fez um lap dance caprichado pra {{eu}}, rebolando no colo... 💃🔥", "{{eu}} ficou hipnotizado(a) com {{alvo}} dançando bem pertinho... 😏", "{{alvo}} provocou {{eu}} a música inteira, sem deixar tocar... 🔥"];
module.exports = { name: 'lapdance', aliases: [], description: '+18 Lap dance entre maiores de 18 anos, com consentimento (GIF)',
 async run(sock, msg, args) {
  if (await travaVip18(sock, msg, 'lapdance')) return;
  const alvoInfo = await resolverAlvo(sock, msg, args);
  if (!alvoInfo.temAlvo) { await responder(sock, msg.key.remoteJid, msg, '🔞 *+18 — só para maiores de 18 anos, com consentimento.*\n━━━━━━━━━━━━━━━\n💃 Use: $lapdance @pessoa'); return; }
  const texto = frases[Math.floor(Math.random() * frases.length)].replaceAll('{{alvo}}', alvoInfo.texto).replaceAll('{{eu}}', msg.pushName || 'Você');
  await enviarGif18(sock, msg, 'lapdance', texto, null, alvoInfo.mentions);
 } };
