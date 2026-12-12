// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = {
  name: 'desafio', aliases: ['dare'],
  description: 'Desafio',
  async run(sock, msg, args) {
    const q=['Mande um audio cantando','Troque sua foto por 1 hora','Fale so em caps por 5 minutos','Imite um animal no grupo']; await responder(sock, msg.key.remoteJid, msg, `🔥 Desafio: ${q[Math.floor(Math.random()*q.length)]}`);
  }
};
