// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $fugir @pessoa: interacao de brincadeira com mencao de verdade.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
  '🏃 Você fugiu de {alvo} igual desenho animado! Poeira pra todo lado! 💨',
  '🏃‍♂️ Você chamou {alvo} pra fugir junto. Missão fuga ativada! 🕶️',
  '💨 {alvo} piscou e você já tinha sumido. Velocidade máxima!',
  '🏃 Você correu de {alvo} porque esqueceu a carteira em casa! 😅',
];
module.exports = { name: 'fugir', aliases: ['fugindo','correndo'], description: 'Interacao $fugir @pessoa',
 async run(sock, msg, args) {
  const alvoInfo = await resolverAlvo(sock, msg, args, 'a galera');
  const texto = vida.sorteia(FRASES).replaceAll('{alvo}', alvoInfo.texto);
  await sock.sendMessage(msg.key.remoteJid, { text: texto, ...(alvoInfo.mentions.length ? { mentions: alvoInfo.mentions } : {}) }, { quoted: msg });
 } };
