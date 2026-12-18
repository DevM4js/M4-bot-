// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases = ["{{eu}} deu morango na boca de {{alvo}}, bem devagarinho... 🍓😏", "{{alvo}} mordeu o morango nos lábios de {{eu}} e o beijo veio junto... 🔥", "{{eu}} e {{alvo}} dividiram morangos entre beijos quentes... 🍓"];
module.exports = { name: 'morango', aliases: [], description: '+18 Morango entre maiores de 18 anos, com consentimento (GIF)',
 async run(sock, msg, args) {
  if (await travaVip18(sock, msg, 'morango')) return;
  const alvoInfo = await resolverAlvo(sock, msg, args);
  if (!alvoInfo.temAlvo) { await responder(sock, msg.key.remoteJid, msg, '🔞 *+18 — só para maiores de 18 anos, com consentimento.*\n━━━━━━━━━━━━━━━\n🍓 Use: $morango @pessoa'); return; }
  const texto = frases[Math.floor(Math.random() * frases.length)].replaceAll('{{alvo}}', alvoInfo.texto).replaceAll('{{eu}}', msg.pushName || 'Você');
  await enviarGif18(sock, msg, 'morango', texto, null, alvoInfo.mentions);
 } };
