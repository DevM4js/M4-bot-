// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $afk <motivo>: marca a pessoa como ausente e mostra o painel
// de ausência criada. Quem marcar ela no grupo recebe o painel
// de usuário ausente (com o tempo), e quando ela mandar
// qualquer mensagem o AFK sai sozinho. Ver utils/afk.js.
const { responder } = require('../utils/header');
const afk = require('../utils/afk');
module.exports = { name: 'afk', aliases: ['ausente'], description: 'Ficar ausente: $afk <motivo> (quem te marcar vê o painel)',
 async run(sock, msg, args) {
  const motivo = args.join(' ').trim() || 'sem motivo';
  const entrada = afk.definir(msg, sock, motivo);
  if (!entrada) {
    await responder(sock, msg.key.remoteJid, msg, 'Eita, não consegui identificar quem mandou pra marcar o AFK 😅 Tenta de novo aí.');
    return;
  }
  await responder(sock, msg.key.remoteJid, msg, afk.painelCriado(entrada.motivo));
 } };
