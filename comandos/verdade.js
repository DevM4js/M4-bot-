// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = {
  name: 'verdade', aliases: ['truth'],
  description: 'Verdade',
  async run(sock, msg, args) {
    const q=['Qual foi a coisa mais vergonhosa que ja fez?','Voce ja mentiu hoje?','Qual seu crush secreto?']; await responder(sock, msg.key.remoteJid, msg, `💬 Verdade: ${q[Math.floor(Math.random()*q.length)]}`);
  }
};
