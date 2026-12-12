// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = {
  name: 'roleta', aliases: ['roulette'],
  description: 'Roleta',
  async run(sock, msg, args) {
    const n=Math.floor(Math.random()*37); await responder(sock, msg.key.remoteJid, msg, `🎡 A roleta girou, girou... parou no *${n}* ${n===0?'🟢':n%2?'🔴':'⚫'}`);
  }
};
