// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $dormir @pessoa: interacao de brincadeira com mencao de verdade.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
  '😴 Você mandou {alvo} ir dormir. Boa noite, sem celular na cama! 🌙',
  '🛏️ Você ajeitou a coberta de {alvo}. Dorme bem! 💤',
  '🌙 Hora de nanar, {alvo}! Amanhã é outro dia. 😴',
  '💤 Você contou carneirinhos pra {alvo} dormir. Um, dois, três... 🐑',
];
module.exports = { name: 'dormir', aliases: ['dormindo','nanar'], description: 'Interacao $dormir @pessoa',
 async run(sock, msg, args) {
  const alvoInfo = await resolverAlvo(sock, msg, args, 'a galera');
  const texto = vida.sorteia(FRASES).replaceAll('{alvo}', alvoInfo.texto);
  await sock.sendMessage(msg.key.remoteJid, { text: texto, ...(alvoInfo.mentions.length ? { mentions: alvoInfo.mentions } : {}) }, { quoted: msg });
 } };
