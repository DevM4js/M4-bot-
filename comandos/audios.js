// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const banco = require('../utils/audiosSalvos');

module.exports = { name: 'audios', aliases: ['listaraudios', 'audiosguardados'], description: 'Lista os áudios guardados do grupo',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const lista = banco.listar(jid);
  if (!lista.length) {
    await responder(sock, jid, msg, '🎙️ Nenhum áudio guardado ainda!\nResponde um áudio com $guardaraudio <nome> pra guardar o primeiro.');
    return;
  }
  const linhas = lista.map((a, i) =>
    `${i + 1}. 🔊 *${a.nome}*${a.segundos ? ` (${a.segundos}s)` : ''}`);
  await responder(sock, jid, msg,
    `🎙️ *ÁUDIOS GUARDADOS* (${lista.length}/${banco.MAX_POR_GRUPO})\n${vida.SEP}\n`
    + linhas.join('\n')
    + `\n${vida.SEP}\nSolta com $soltaraudio <nome>\nFigurinha com som: responde ela com $figaudio <nome>`);
 } };
