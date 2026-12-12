// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $figaudio: figurinha COM SOM EMBUTIDO (sound sticker do
// WhatsApp). Jeitos de usar:
//  - responde um vídeo/GIF com som: figurinha animada com o
//    áudio do vídeo dentro (até 5s), toque pra ouvir;
//  - manda uma foto com a legenda $figaudio marcando
//    (respondendo) um áudio: figurinha estática com esse
//    áudio dentro (até 10s);
//  - responde só uma foto: figurinha normal + instrução.
// Bio de quem usou + M4 BOT. $s_audio continua valendo como
// alias. Qualquer falha na montagem do formato novo cai pro
// envio pareado (figurinha + áudio separados) e o motivo
// exato vai pro terminal. Nunca silêncio.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { makeSticker, extrairAudioInfo, criarFigurinhaBuffer, enviarFigurinhaComSom, temFfmpeg, MSG_SEM_FFMPEG, LIMITE_ANIMADA, LIMITE_ESTATICA } = require('../utils/sticker');
const { baixarMidia, desembrulhar } = require('../utils/midia');

const INSTRUCAO = 'Quer figurinha com som? 🎨🔊\n' + vida.SEP + '\n'
  + '• Responde um vídeo ou GIF com som usando $figaudio\n'
  + '• Ou manda uma foto com a legenda $figaudio marcando um áudio\n'
  + 'A figurinha volta com o som dentro dela, é só tocar pra ouvir!';

function contexto(msg) {
  const m = msg.message || {};
  return m.extendedTextMessage?.contextInfo
    || m.imageMessage?.contextInfo
    || m.videoMessage?.contextInfo
    || m.documentMessage?.contextInfo
    || m.audioMessage?.contextInfo
    || m.stickerMessage?.contextInfo
    || null;
}

module.exports = { name: 'figaudio', aliases: ['s_audio', 'saudio', 'figurinhaaudio', 'figsom'], description: 'Figurinha com som embutido: $figaudio (responde vídeo/GIF, ou foto marcando áudio)',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const m = msg.message || {};
  const ctx = contexto(msg);
  const citado = desembrulhar(ctx && ctx.quotedMessage);
  // Mídia visual: direta (legenda com o comando) ou citada.
  const visual = m.videoMessage ? { videoMessage: m.videoMessage }
    : m.imageMessage ? { imageMessage: m.imageMessage }
    : citado.videoMessage ? { videoMessage: citado.videoMessage }
    : citado.imageMessage ? { imageMessage: citado.imageMessage }
    : null;
  // Áudio marcado à parte (foto com legenda respondendo áudio).
  const audioMarcado = citado.audioMessage ? { audioMessage: citado.audioMessage } : null;

  if (!visual) {
    await responder(sock, jid, msg, INSTRUCAO);
    return;
  }
  await responder(sock, jid, msg, vida.esperaFigurinha());
  try {
    if (!await temFfmpeg()) { await responder(sock, jid, msg, MSG_SEM_FFMPEG); return; }
    const ehVideo = !!visual.videoMessage;
    const bufVisual = await baixarMidia(sock, msg, visual)
      .catch(e => { throw new Error('baixar a mídia marcada: ' + (e && e.message || e)); });
    if (!bufVisual || !bufVisual.length) throw new Error('mídia marcada veio vazia');

    // Áudio: o marcado à parte tem preferência; senão, o do
    // próprio vídeo/GIF. Foto sem áudio marcado = sem som.
    const maxSegundos = ehVideo ? 5 : 10;
    let audioInfo = null;
    if (audioMarcado) {
      const bufAudio = await baixarMidia(sock, msg, audioMarcado)
        .catch(e => { console.log('⚠️ $figaudio: não baixei o áudio marcado (' + (e && e.message || e) + ')'); return null; });
      if (bufAudio) audioInfo = await extrairAudioInfo(bufAudio, maxSegundos, 'opus');
      if (!audioInfo) console.log('⚠️ $figaudio: áudio marcado não virou opus válido.');
    } else if (ehVideo) {
      audioInfo = await extrairAudioInfo(bufVisual, maxSegundos, 'opus');
      if (!audioInfo) console.log('⚠️ $figaudio: vídeo sem faixa de áudio aproveitável (sem som ou formato estranho).');
    }

    const webp = await criarFigurinhaBuffer(bufVisual, msg, null, {
      animado: ehVideo,
      maxSegundos: ehVideo ? 5 : 0,
      maxBytes: ehVideo ? LIMITE_ANIMADA : LIMITE_ESTATICA,
    });
    if (!webp) {
      console.log(`⚠️ $figaudio: figurinha ${ehVideo ? 'animada de 5s' : 'estática'} não coube no limite, tentando figurinha normal + áudio pareado.`);
      const fez = await makeSticker(sock, jid, bufVisual, msg);
      if (fez && audioInfo) {
        await sock.sendMessage(jid, { audio: audioInfo.buffer, mimetype: audioInfo.mimetype, ptt: false, seconds: Math.max(1, Math.round(audioInfo.segundos)) }, { quoted: msg });
      }
      return;
    }

    if (audioInfo) {
      try {
        await enviarFigurinhaComSom(sock, jid, webp, audioInfo.buffer, msg, null, { animado: ehVideo, maxSegundosAudio: maxSegundos });
        return; // figurinha com som entregue
      } catch (e) {
        console.log('⚠️ $figaudio: som embutido não foi (' + (e && e.message || e) + '), mandando pareado. Figurinha ' + Math.round(webp.length / 1024) + 'KB, áudio ' + Math.round(audioInfo.buffer.length / 1024) + 'KB.');
      }
      // Fallback pareado: figurinha (bio normal) + áudio.
      await sock.sendMessage(jid, { sticker: webp }, { quoted: msg });
      await sock.sendMessage(jid, { audio: audioInfo.buffer, mimetype: audioInfo.mimetype, ptt: false, seconds: Math.max(1, Math.round(audioInfo.segundos)) }, { quoted: msg });
      return;
    }

    // Sem áudio aproveitável: entrega a figurinha e explica.
    await sock.sendMessage(jid, { sticker: webp }, { quoted: msg });
    await responder(sock, jid, msg, ehVideo
      ? 'Figurinha criada! 🎨\n' + vida.SEP + '\nSó não consegui tirar o áudio desse vídeo. Tenta um vídeo com som da próxima vez 🔊'
      : 'Figurinha criada! 🎨\n' + vida.SEP + '\nPra ter som embutido, manda a foto com a legenda $figaudio marcando um áudio, ou responde um vídeo com som 🔊');
  } catch (e) {
    console.log('❌ $figaudio: ' + (e && e.message || e));
    await responder(sock, jid, msg, vida.erro('criar a figurinha com áudio. Tenta de novo com um vídeo curtinho com som.'));
  }
 } };
