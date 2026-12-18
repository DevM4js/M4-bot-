// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases = ["{{eu}} e {{alvo}} se olharam no espelho o tempo todo, sem desviar o olhar... 🪞🔥", "{{alvo}} adorou se ver nos braços de {{eu}} pelo reflexo... 😏", "O espelho mostrou tudo que {{eu}} e {{alvo}} fizeram... 🔥"];
module.exports = { name: 'espelho', aliases: [], description: '+18 Espelho entre maiores de 18 anos, com consentimento (GIF)',
 async run(sock, msg, args) {
  if (await travaVip18(sock, msg, 'espelho')) return;
  const alvoInfo = await resolverAlvo(sock, msg, args);
  if (!alvoInfo.temAlvo) { await responder(sock, msg.key.remoteJid, msg, '🔞 *+18 — só para maiores de 18 anos, com consentimento.*\n━━━━━━━━━━━━━━━\n🪞 Use: $espelho @pessoa'); return; }
  const texto = frases[Math.floor(Math.random() * frases.length)].replaceAll('{{alvo}}', alvoInfo.texto).replaceAll('{{eu}}', msg.pushName || 'Você');
  await enviarGif18(sock, msg, 'espelho', texto, null, alvoInfo.mentions);
 } };
