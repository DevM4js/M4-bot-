// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $megasena: gera numeros da Mega-Sena pra jogar.
const { responder } = require('../utils/header');
module.exports = { name: 'megasena', aliases: ['numerosmegasena'], description: 'Numeros da Mega-Sena: $megasena [jogos]',
 async run(sock, msg, args) {
  const jogos = Math.min(5, Math.max(1, parseInt(args[0]) || 1));
  const linhas = [];
  for (let j = 0; j < jogos; j++) {
    const nums = new Set();
    while (nums.size < 6) nums.add(Math.floor(Math.random() * 60) + 1);
    linhas.push('🍀 ' + [...nums].sort((a, b) => a - b).map((n) => String(n).padStart(2, '0')).join(' - '));
  }
  await responder(sock, msg.key.remoteJid, msg, '💰 *MEGA-SENA — NÚMEROS DA SORTE*\n━━━━━━━━━━━━━━━\n' + linhas.join('\n') + '\n━━━━━━━━━━━━━━━\nBoa sorte! Se ganhar, lembra do M4 BOT 😄');
 } };
