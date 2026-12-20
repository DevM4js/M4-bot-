// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $audio <texto>: voz em PT-BR (Google Translate TTS, grátis,
// sem chave). O texto é quebrado em pedaços de até 200
// caracteres (limite do Google) e os áudios são juntados.
//
// POR QUE NÃO FUNCIONAVA: o MP3 do Google ia marcado como nota
// de voz (ptt) com mimetype audio/mpeg — nota de voz no
// WhatsApp é opus/ogg, então o áudio não abria/tocava no
// celular. Agora converte pra opus mono 48kHz com ffmpeg e
// manda como nota de voz de verdade; sem ffmpeg, manda o MP3
// como áudio normal (ptt desligado), que também toca.
// Fonte reserva: se translate.google.com falhar ou devolver
// página de bloqueio em vez de MP3, tenta
// translate.googleapis.com. Erro nunca é silêncio: avisa no
// chat e registra o motivo no terminal.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const UA = 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36';
const FONTES = [
  { nome: 'translate.google.com', url: 'https://translate.google.com/translate_tts', client: 'tw-ob' },
  { nome: 'translate.googleapis.com', url: 'https://translate.googleapis.com/translate_tts', client: 'gtx' },
];

function quebrar(texto, max) {
  const partes = [];
  let atual = '';
  for (const palavra of texto.split(/\s+/)) {
    // Palavra gigante sem espaço: corta na marra pra caber.
    const pedacos = palavra.length > max
      ? palavra.match(new RegExp(`.{1,${max}}`, 'g')) : [palavra];
    for (const p of pedacos) {
      if ((atual + ' ' + p).trim().length > max) {
        if (atual) partes.push(atual.trim());
        atual = p;
      } else atual = (atual + ' ' + p).trim();
    }
  }
  if (atual) partes.push(atual.trim());
  return partes;
}

function ehMp3(buf) {
  if (!buf || buf.length < 512) return false;
  // ID3 ou sincronismo de frame MPEG (0xFF 0xEx/Fx). Página de
  // bloqueio/captcha do Google vem em HTML e cai aqui.
  return buf.toString('latin1', 0, 3) === 'ID3'
    || (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0);
}

// v2.18.50: pedacos em PARALELO (antes um atras do outro,
// 20s cada) e cache do texto repetido.
const cacheVoz = new Map();
async function baixarDaFonte(fonte, partes) {
  const bufs = await Promise.all(partes.map(async (p) => {
    const r = await axios.get(fonte.url, {
      params: { ie: 'UTF-8', tl: 'pt-BR', client: fonte.client, q: p },
      responseType: 'arraybuffer', timeout: 12000,
      headers: { 'User-Agent': UA },
    });
    const buf = Buffer.from(r.data);
    if (!ehMp3(buf)) throw new Error(`resposta não é MP3 (${buf.length} bytes)`);
    return buf;
  }));
  return Buffer.concat(bufs);
}

module.exports = { name: 'audio', aliases: ['falar', 'tts'], description: 'Voz em PT-BR: $audio <texto>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const texto = args.join(' ').trim();
  if (!texto) {
    await responder(sock, jid, msg, 'Use: $audio <texto>\nEx: $audio fala galera, o M4 BOT chegou\nLimite: 500 caracteres.');
    return;
  }
  if (texto.length > 500) {
    await responder(sock, jid, msg, 'Texto muito grande 😅\nLimite: 500 caracteres.');
    return;
  }
  await responder(sock, jid, msg, vida.espera('seu audio'));
  const partes = quebrar(texto, 200);
  let mp3 = cacheVoz.get(texto.toLowerCase()) || null, ultimoErro = null;
  for (const fonte of mp3 ? [] : FONTES) {
    try {
      mp3 = await baixarDaFonte(fonte, partes);
      if (cacheVoz.size > 30) cacheVoz.clear();
      cacheVoz.set(texto.toLowerCase(), mp3);
      console.log(`🔊 $audio: voz gerada via ${fonte.nome} (${Math.round(mp3.length / 1024)}KB, ${partes.length} parte(s))`);
      break;
    } catch (e) {
      ultimoErro = e;
      console.log(`⚠️ $audio: fonte ${fonte.nome} falhou (${e && e.message || e}), tentando a próxima.`);
    }
  }
  if (!mp3) {
    console.log('❌ $audio: nenhuma fonte de voz respondeu:', ultimoErro && ultimoErro.message || ultimoErro);
    await responder(sock, jid, msg, vida.erro('gerar o áudio agora. Tenta de novo daqui a pouco.'));
    return;
  }
  try {
    // Nota de voz de verdade: opus/ogg. Reaproveita o extrator
    // da figurinha (ffmpeg, mono 48kHz, duração real).
    const { extrairAudioInfo } = require('../utils/sticker');
    const opus = await extrairAudioInfo(mp3, 0, 'opus').catch(() => null);
    if (opus) {
      await sock.sendMessage(jid, {
        audio: opus.buffer, mimetype: 'audio/ogg; codecs=opus', ptt: true,
        seconds: Math.max(1, Math.round(opus.segundos)),
      }, { quoted: msg });
      return;
    }
    const { normalizarAudioWhatsapp } = require('../utils/video');
    const pronto = await normalizarAudioWhatsapp(mp3, { minSegundos: 0.3 }).catch(() => null);
    if (!pronto) throw new Error('audio gerado nao validou');
    await sock.sendMessage(jid, { audio: pronto.buf, mimetype: pronto.mimetype, ptt: false, seconds: Math.max(1, Math.round(pronto.segundos)) }, { quoted: msg });
  } catch (e) {
    console.log('❌ $audio: falha ao enviar:', e && e.message || e);
    await responder(sock, jid, msg, vida.erro('mandar o áudio. Tenta de novo aí.'));
  }
 } };
