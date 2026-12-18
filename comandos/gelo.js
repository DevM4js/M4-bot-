// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases = ["{{eu}} passou um cubo de gelo devagar pelo corpo de {{alvo}}, arrepiando tudo... 🧊🔥", "{{alvo}} derreteu com o gelo deslizando pela pele, pedindo mais... 😏", "{{eu}} e {{alvo}} brincaram com gelo até o clima esquentar de vez... 🔥"];
module.exports = { name: 'gelo', aliases: [], description: '+18 Gelo entre maiores de 18 anos, com consentimento (GIF)',
 async run(sock, msg, args) {
  if (await travaVip18(sock, msg, 'gelo')) return;
  const alvoInfo = await resolverAlvo(sock, msg, args);
  if (!alvoInfo.temAlvo) { await responder(sock, msg.key.remoteJid, msg, '🔞 *+18 — só para maiores de 18 anos, com consentimento.*\n━━━━━━━━━━━━━━━\n🧊 Use: $gelo @pessoa'); return; }
  const texto = frases[Math.floor(Math.random() * frases.length)].replaceAll('{{alvo}}', alvoInfo.texto).replaceAll('{{eu}}', msg.pushName || 'Você');
  await enviarGif18(sock, msg, 'gelo', texto, null, alvoInfo.mentions);
 } };
