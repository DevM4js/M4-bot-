// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $senha [tamanho]: senha forte de verdade (todas as classes + medidor).
const { responder } = require('../utils/header');
const crypto = require('crypto');
module.exports = { name: 'senha', aliases: ['password','gerarsenha','senhaforte'], description: 'Gera senha forte: $senha [tamanho]',
 async run(sock, msg, args) {
  const n = Math.min(64, Math.max(8, parseInt(args[0]) || 16));
  const classes = ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz', '0123456789', '!@#$%&*+-_='];
  const todos = classes.join('');
  const sorteio = (str) => str[crypto.randomInt(str.length)];
  let chars = classes.map(sorteio); // garante 1 de cada classe
  while (chars.length < n) chars.push(sorteio(todos));
  for (let i = chars.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  const senha = chars.join('');
  const forca = n >= 20 ? '🟢 Fortíssima' : n >= 14 ? '🟢 Forte' : n >= 10 ? '🟡 Boa' : '🟠 Aceitável (usa 14+ pra conta importante)';
  await responder(sock, msg.key.remoteJid, msg, `🔐 *SENHA GERADA* (${n} caracteres)\n━━━━━━━━━━━━━━━\n*${senha}*\n\n💪 Força: ${forca}\n━━━━━━━━━━━━━━━\nNão compartilha com ninguém e não usa a mesma senha em tudo!`);
 } };
