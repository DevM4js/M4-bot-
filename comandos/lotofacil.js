// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $lotofacil: gera numeros da Lotofácil pra jogar.
const { responder } = require('../utils/header');
module.exports = { name: 'lotofacil', aliases: ['numeroslotofacil'], description: 'Numeros da Lotofácil: $lotofacil [jogos]',
 async run(sock, msg, args) {
  const jogos = Math.min(5, Math.max(1, parseInt(args[0]) || 1));
  const linhas = [];
  for (let j = 0; j < jogos; j++) {
    const nums = new Set();
    while (nums.size < 15) nums.add(Math.floor(Math.random() * 25) + 1);
    linhas.push('🍀 ' + [...nums].sort((a, b) => a - b).map((n) => String(n).padStart(2, '0')).join(' - '));
  }
  await responder(sock, msg.key.remoteJid, msg, '🍀 *LOTOFÁCIL — NÚMEROS DA SORTE*\n━━━━━━━━━━━━━━━\n' + linhas.join('\n') + '\n━━━━━━━━━━━━━━━\nBoa sorte! Se ganhar, lembra do M4 BOT 😄');
 } };
