// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases = ["{{alvo}} apareceu de cosplay e {{eu}} perdeu o controle na hora... 🎭🔥", "{{eu}} e {{alvo}} entraram no personagem e a fantasia virou realidade +18... 😏", "A fantasia de {{alvo}} deixou {{eu}} sem palavras... e sem roupa também 🔥"];
module.exports = { name: 'cosplay18', aliases: [], description: '+18 Cosplay +18 entre maiores de 18 anos, com consentimento (GIF)',
 async run(sock, msg, args) {
  if (await travaVip18(sock, msg, 'cosplay18')) return;
  const alvoInfo = await resolverAlvo(sock, msg, args);
  if (!alvoInfo.temAlvo) { await responder(sock, msg.key.remoteJid, msg, '🔞 *+18 — só para maiores de 18 anos, com consentimento.*\n━━━━━━━━━━━━━━━\n🎭 Use: $cosplay18 @pessoa'); return; }
  const texto = frases[Math.floor(Math.random() * frases.length)].replaceAll('{{alvo}}', alvoInfo.texto).replaceAll('{{eu}}', msg.pushName || 'Você');
  await enviarGif18(sock, msg, 'cosplay18', texto, null, alvoInfo.mentions);
 } };
