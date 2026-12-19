// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const banco = require('../utils/audiosSalvos');

module.exports = { name: 'soltaraudio', aliases: ['tocaraudio', 'mandaraudio'], description: 'Solta um áudio guardado: $soltaraudio <nome>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = args.join(' ');
  if (!nome) {
    await responder(sock, jid, msg, 'Qual áudio? 🎙️\nExemplo: $soltaraudio corinthians\nLista os guardados com $audios');
    return;
  }
  const item = banco.buscar(jid, nome);
  if (!item) {
    await responder(sock, jid, msg, `Não achei o áudio *${banco.normalizarNome(nome)}* 😅\nVê os guardados com $audios`);
    return;
  }
  await sock.sendMessage(jid, {
    audio: item.buf, mimetype: 'audio/ogg; codecs=opus', ptt: true,
    seconds: Math.max(1, item.segundos || 1),
  }, { quoted: msg });
 } };
