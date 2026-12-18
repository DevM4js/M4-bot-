// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases = ["{{eu}} e {{alvo}} entraram na banheira de espuma e o banho virou outra coisa... 🛁🔥", "{{alvo}} relaxou nos braços de {{eu}} na água quentinha, clima esquentando... 😏", "Espuma pra todo lado e {{eu}} e {{alvo}} sem pressa nenhuma de sair... 🔥"];
module.exports = { name: 'banheira', aliases: [], description: '+18 Banheira entre maiores de 18 anos, com consentimento (GIF)',
 async run(sock, msg, args) {
  if (await travaVip18(sock, msg, 'banheira')) return;
  const alvoInfo = await resolverAlvo(sock, msg, args);
  if (!alvoInfo.temAlvo) { await responder(sock, msg.key.remoteJid, msg, '🔞 *+18 — só para maiores de 18 anos, com consentimento.*\n━━━━━━━━━━━━━━━\n🛁 Use: $banheira @pessoa'); return; }
  const texto = frases[Math.floor(Math.random() * frases.length)].replaceAll('{{alvo}}', alvoInfo.texto).replaceAll('{{eu}}', msg.pushName || 'Você');
  await enviarGif18(sock, msg, 'banheira', texto, null, alvoInfo.mentions);
 } };
