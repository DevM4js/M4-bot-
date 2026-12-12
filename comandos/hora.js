// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = {
  name: 'hora', aliases: ['horario'],
  description: 'Hora',
  async run(sock, msg, args) {
    await responder(sock, msg.key.remoteJid, msg, `🕐 ${new Date().toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})}`);
  }
};
