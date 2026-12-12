// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = {
  name: 'dado', aliases: ['dice'],
  description: 'Dado',
  async run(sock, msg, args) {
    const n=Math.floor(Math.random()*6)+1; await responder(sock, msg.key.remoteJid, msg, `🎲 Joguei o dado... caiu *${n}*${n===6?' — SEIS! Sorte pura! 🍀':n===1?' — um... que azar 😅':''}`);
  }
};
