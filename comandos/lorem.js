// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $lorem [paragrafos]: texto de enchimento pra testar layout.
const { responder } = require('../utils/header');
const FRASES = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Curabitur pretium tincidunt lacus, nulla gravida orci a odio.',
  'Nullam varius, turpis et commodo pharetra, est eros bibendum elit.',
  'Fusce lobortis dui sagittis ornare iaculis.',
];
module.exports = { name: 'lorem', aliases: ['loremipsum','textolorem'], description: 'Texto lorem ipsum: $lorem [paragrafos]',
 async run(sock, msg, args) {
  const qtd = Math.min(5, Math.max(1, parseInt(args[0]) || 1));
  const paragrafos = [];
  for (let p = 0; p < qtd; p++) {
    const frases = [];
    for (let i = 0; i < 4; i++) frases.push(FRASES[Math.floor(Math.random() * FRASES.length)]);
    paragrafos.push(frases.join(' '));
  }
  await responder(sock, msg.key.remoteJid, msg, '📝 *LOREM IPSUM*\n━━━━━━━━━━━━━━━\n' + paragrafos.join('\n\n'));
 } };
