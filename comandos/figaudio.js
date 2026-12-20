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
const { baixarMidia, desembrulharInfo, contextoDaMensagem, MSG_VISUALIZACAO_UNICA } = require('../utils/midia');
const bancoAudios = require('../utils/audiosSalvos');

const INSTRUCAO = 'Quer figurinha com som? 🎨🔊\n' + vida.SEP + '\n'
  + '• Responde um vídeo ou GIF com som usando $figaudio\n'
  + '• Ou manda uma foto com a legenda $figaudio marcando um áudio\n'
  + '• Ou responde uma figurinha/foto com $figaudio <nome> usando um áudio guardado ($audios lista)\n'
  + 'A figurinha volta com o som dentro dela, é só tocar pra ouvir!';

function contexto(msg) { return contextoDaMensagem(msg.message || {}); }

module.exports = { name: 'figaudio', aliases: ['s_audio', 'saudio', 'figurinhaaudio', 'figsom'], description: 'Figurinha com som embutido: $figaudio (responde vídeo/GIF, ou foto marcando áudio)',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const diretaInfo = desembrulharInfo(msg.message || {});
  const m = diretaInfo.mensagem;
  const ctx = contexto(msg);
  const citadaInfo = desembrulharInfo(ctx && ctx.quotedMessage);
  const citado = citadaInfo.mensagem;
  // Mídia visual: direta (legenda com o comando) ou citada.
  const visual = m.videoMessage ? { videoMessage: m.videoMessage }
    : m.imageMessage ? { imageMessage: m.imageMessage }
    : m.stickerMessage ? { stickerMessage: m.stickerMessage }
    : citado.videoMessage ? { videoMessage: citado.videoMessage }
    : citado.imageMessage ? { imageMessage: citado.imageMessage }
    : citado.stickerMessage ? { stickerMessage: citado.stickerMessage }
    : null;
  // Áudio marcado à parte (foto com legenda respondendo áudio).
  const audioMarcado = citado.audioMessage ? { audioMessage: citado.audioMessage } : null;
  // Visualização única (visual ou áudio marcado) não baixa nem converte.
  const visualDireto = !!(m.videoMessage || m.imageMessage || m.stickerMessage);
  if ((visual && (visualDireto ? diretaInfo.visualizacaoUnica : citadaInfo.visualizacaoUnica)) ||
      (audioMarcado && citadaInfo.visualizacaoUnica)) {
    await responder(sock, jid, msg, MSG_VISUALIZACAO_UNICA);
    return;
  }

  if (!visual) {
    await responder(sock, jid, msg, INSTRUCAO);
    return;
  }
  await responder(sock, jid, msg, vida.esperaFigurinha());
  try {
    if (!await temFfmpeg()) { await responder(sock, jid, msg, MSG_SEM_FFMPEG); return; }
    const ehVideo = !!visual.videoMessage || !!(visual.stickerMessage && visual.stickerMessage.isAnimated);
    const chaveCitada = ctx && ctx.stanzaId ? { remoteJid: jid, id: ctx.stanzaId, participant: ctx.participant, fromMe: false } : msg.key;
    const bufVisual = await baixarMidia(sock, msg, visual, { chaveMensagem: visual === audioMarcado ? chaveCitada : (m.videoMessage || m.imageMessage || m.stickerMessage ? msg.key : chaveCitada) })
      .catch(e => { throw new Error('baixar a mídia marcada: ' + (e && e.message || e)); });
    if (!bufVisual || !bufVisual.length) throw new Error('mídia marcada veio vazia');

    // Áudio: o marcado à parte tem preferência; senão, o do
    // próprio vídeo/GIF. Foto sem áudio marcado = sem som.
    const maxSegundos = ehVideo ? 5 : 10;
    let audioInfo = null;
    // $figaudio <nome>: áudio guardado no banco do grupo entra
    // na figurinha (tem preferência sobre o som do vídeo).
    const nomeGuardado = (args || []).join(' ').trim();
    if (nomeGuardado) {
      const guardado = bancoAudios.buscar(jid, nomeGuardado);
      if (!guardado) {
        await responder(sock, jid, msg, `Não achei o áudio guardado *${bancoAudios.normalizarNome(nomeGuardado)}* 😅\nVê os guardados com $audios ou guarda um com $guardaraudio <nome>`);
        return;
      }
      audioInfo = await extrairAudioInfo(guardado.buf, maxSegundos, 'opus');
      if (!audioInfo) console.log('⚠️ $figaudio: áudio guardado não virou opus válido.');
    }
    if (!audioInfo && audioMarcado) {
      const bufAudio = await baixarMidia(sock, msg, audioMarcado, { chaveMensagem: chaveCitada })
        .catch(e => { console.log('⚠️ $figaudio: não baixei o áudio marcado (' + (e && e.message || e) + ')'); return null; });
      if (bufAudio) audioInfo = await extrairAudioInfo(bufAudio, maxSegundos, 'opus');
      if (!audioInfo) console.log('⚠️ $figaudio: áudio marcado não virou opus válido.');
    } else if (ehVideo) {
      audioInfo = await extrairAudioInfo(bufVisual, maxSegundos, 'opus');
      if (!audioInfo) console.log('⚠️ $figaudio: vídeo sem faixa de áudio aproveitável (sem som ou formato estranho).');
    }

    let webp = await criarFigurinhaBuffer(bufVisual, msg, null, {
      animado: ehVideo,
      maxSegundos: ehVideo ? 5 : 0,
      maxBytes: ehVideo ? LIMITE_ANIMADA : LIMITE_ESTATICA,
    });
    if (!webp && ehVideo) {
      // Não coube em 5s: tenta 3s antes de desistir do embutido.
      webp = await criarFigurinhaBuffer(bufVisual, msg, null, {
        animado: true, maxSegundos: 3, maxBytes: LIMITE_ANIMADA,
      });
      if (webp && audioInfo && audioInfo.segundos > 3.5) {
        const curto = await extrairAudioInfo(bufVisual, 3, 'opus').catch(() => null);
        if (curto) audioInfo = curto;
      }
    }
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
        await responder(sock, jid, msg, '🎨🔊 Figurinha com som pronta! Toca nela pra ouvir o áudio embutido.');
        return; // figurinha com som entregue
      } catch (e) {
        console.log('⚠️ $figaudio: som embutido não foi (' + (e && e.message || e) + '), mandando pareado. Figurinha ' + Math.round(webp.length / 1024) + 'KB, áudio ' + Math.round(audioInfo.buffer.length / 1024) + 'KB.');
      }
      // Fallback pareado: figurinha (bio normal) + áudio.
      await sock.sendMessage(jid, { sticker: webp }, { quoted: msg });
      await sock.sendMessage(jid, { audio: audioInfo.buffer, mimetype: audioInfo.mimetype, ptt: false, seconds: Math.max(1, Math.round(audioInfo.segundos)) }, { quoted: msg });
      await responder(sock, jid, msg, '🎨 Mandei a figurinha e o áudio juntinhos! Seu WhatsApp ainda não aceitou o som embutido nessa, mas o som tá aí 🔊');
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
