// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $acordar @pessoa: interacao de brincadeira com mencao de verdade.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
  '⏰ Você acordou {alvo} no susto! Bora viver o dia! ☀️',
  '🌅 Bom dia, {alvo}! Café na mesa e preguiça pra fora! ☕',
  '🔔 Você tocou o despertador na orelha de {alvo}. Acorda, dorminhoco! 😄',
  '☀️ Você abriu a janela e chamou {alvo}: o dia já começou!',
];
module.exports = { name: 'acordar', aliases: ['acordando','despertar'], description: 'Interacao $acordar @pessoa',
 async run(sock, msg, args) {
  const alvoInfo = await resolverAlvo(sock, msg, args, 'a galera');
  const texto = vida.sorteia(FRASES).replaceAll('{alvo}', alvoInfo.texto);
  await sock.sendMessage(msg.key.remoteJid, { text: texto, ...(alvoInfo.mentions.length ? { mentions: alvoInfo.mentions } : {}) }, { quoted: msg });
 } };
