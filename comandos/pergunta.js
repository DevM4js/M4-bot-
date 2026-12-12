// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = {
  name: 'pergunta', aliases: ['ask'],
  description: 'Pergunta aleatoria',
  async run(sock, msg, args) {
    const q=['Qual seu maior sonho?','Pizza ou hamburguer?','Voce prefere praia ou montanha?','Qual superpoder voce queria?','Qual foi seu dia mais feliz?']; await responder(sock, msg.key.remoteJid, msg, `❓ ${q[Math.floor(Math.random()*q.length)]}`);
  }
};
