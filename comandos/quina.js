// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $quina: gera numeros da Quina pra jogar.
const { responder } = require('../utils/header');
module.exports = { name: 'quina', aliases: ['numerosquina'], description: 'Numeros da Quina: $quina [jogos]',
 async run(sock, msg, args) {
  const jogos = Math.min(5, Math.max(1, parseInt(args[0]) || 1));
  const linhas = [];
  for (let j = 0; j < jogos; j++) {
    const nums = new Set();
    while (nums.size < 5) nums.add(Math.floor(Math.random() * 80) + 1);
    linhas.push('🍀 ' + [...nums].sort((a, b) => a - b).map((n) => String(n).padStart(2, '0')).join(' - '));
  }
  await responder(sock, msg.key.remoteJid, msg, '🎱 *QUINA — NÚMEROS DA SORTE*\n━━━━━━━━━━━━━━━\n' + linhas.join('\n') + '\n━━━━━━━━━━━━━━━\nBoa sorte! Se ganhar, lembra do M4 BOT 😄');
 } };
