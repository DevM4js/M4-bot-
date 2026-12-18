// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases = ["{{eu}} e {{alvo}} pararam o carro num lugar reservado e o banco de trás ferveu... 🚗🔥", "{{alvo}} puxou {{eu}} pra perto dentro do carro, vidros embaçados... 😏", "{{eu}} e {{alvo}} fizeram o carro balançar, com consentimento e discrição... 🔥"];
module.exports = { name: 'nocarro', aliases: [], description: '+18 No carro entre maiores de 18 anos, com consentimento (GIF)',
 async run(sock, msg, args) {
  if (await travaVip18(sock, msg, 'nocarro')) return;
  const alvoInfo = await resolverAlvo(sock, msg, args);
  if (!alvoInfo.temAlvo) { await responder(sock, msg.key.remoteJid, msg, '🔞 *+18 — só para maiores de 18 anos, com consentimento.*\n━━━━━━━━━━━━━━━\n🚗 Use: $nocarro @pessoa'); return; }
  const texto = frases[Math.floor(Math.random() * frases.length)].replaceAll('{{alvo}}', alvoInfo.texto).replaceAll('{{eu}}', msg.pushName || 'Você');
  await enviarGif18(sock, msg, 'nocarro', texto, null, alvoInfo.mentions);
 } };
