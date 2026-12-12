// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = {
  name: 'caraoucoroa', aliases: ['moeda','coin'],
  description: 'Cara ou coroa',
  async run(sock, msg, args) {
    await responder(sock, msg.key.remoteJid, msg, `🪙 Joguei a moeda no ar... deu ${Math.random()<0.5?'Cara 👑':'Coroa 🪙'}!`);
  }
};
