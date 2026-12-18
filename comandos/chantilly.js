// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases = ["{{eu}} espalhou chantilly em {{alvo}} e foi tirando com a boca... 🍦🔥", "{{alvo}} ficou todo(a) lambuzado(a) de chantilly nas mãos de {{eu}}... 😏", "{{eu}} e {{alvo}} transformaram a sobremesa em brincadeira +18... 🔥"];
module.exports = { name: 'chantilly', aliases: [], description: '+18 Chantilly entre maiores de 18 anos, com consentimento (GIF)',
 async run(sock, msg, args) {
  if (await travaVip18(sock, msg, 'chantilly')) return;
  const alvoInfo = await resolverAlvo(sock, msg, args);
  if (!alvoInfo.temAlvo) { await responder(sock, msg.key.remoteJid, msg, '🔞 *+18 — só para maiores de 18 anos, com consentimento.*\n━━━━━━━━━━━━━━━\n🍦 Use: $chantilly @pessoa'); return; }
  const texto = frases[Math.floor(Math.random() * frases.length)].replaceAll('{{alvo}}', alvoInfo.texto).replaceAll('{{eu}}', msg.pushName || 'Você');
  await enviarGif18(sock, msg, 'chantilly', texto, null, alvoInfo.mentions);
 } };
