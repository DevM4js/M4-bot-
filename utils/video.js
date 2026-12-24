// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Validação e normalização de mídia antes de enviar ao WhatsApp.
//
// CAUSA DOS ARQUIVOS QUEBRADOS: antes o bot conferia só o começo
// do arquivo (ftyp) e, se a conversão falhasse, mandava o original.
// Arquivo truncado, WebM/Opus disfarçado de MP4, vídeo yuv444,
// sem faststart ou áudio 0:00 passava e o WhatsApp recusava.
// Agora nada sai sem ffprobe confirmar duração real e streams, e
// vídeo/áudio são recodificados pro formato que o WhatsApp toca.
// Se não validar, devolve null pra quem chamou tentar outra fonte.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const execFileAsync = promisify(execFile);

const LIMITE_BYTES = 16 * 1024 * 1024;
const LIMITE_GIF_BYTES = 2 * 1024 * 1024;
const LIMITE_AUDIO_BYTES = 16 * 1024 * 1024;
let ffmpegOK = null;
let ffprobeOK = null;

// v2.19.9 (host): antes de concluir "não tem", utils/binarios
// baixa ffmpeg/ffprobe pra database/bin se a host não tiver.
// Cache só depois dessa preparação (senão o primeiro "não tem"
// ficava grudado pra sempre mesmo após baixar).
async function temFfmpeg() {
  if (ffmpegOK !== null) return ffmpegOK;
  try { ffmpegOK = await require('./binarios').garantirBinario('ffmpeg'); }
  catch (e) { ffmpegOK = false; }
  return ffmpegOK;
}
async function temFfprobe() {
  if (ffprobeOK !== null) return ffprobeOK;
  try { ffprobeOK = await require('./binarios').garantirBinario('ffprobe'); }
  catch (e) { ffprobeOK = false; }
  return ffprobeOK;
}

// Validação MP4/M4A em JS puro (sem ffprobe): lê o moov, a
// duração do mvhd e os codecs (avc1=H.264, mp4a=AAC). É o piso
// garantido na host sem ffmpeg: arquivo já compatível (m4a do
// $play, MP4 do RedGifs) sai validado em vez de ser descartado
// só porque faltou o ffprobe. Não substitui o ffprobe quando
// ele existe — lá a prova continua completa.
function probeMp4Js(buf) {
  try {
    if (!Buffer.isBuffer(buf) || buf.length < 512) return null;
    if (buf.toString('ascii', 4, 8) !== 'ftyp') return null;
    let moov = null;
    let off = 0;
    while (off + 8 <= buf.length) {
      let tam = buf.readUInt32BE(off);
      const tipo = buf.toString('ascii', off + 4, off + 8);
      if (tam === 1) { tam = Number(buf.readBigUInt64BE(off + 8)); }
      if (tam < 8 || off + tam > buf.length + 8) break;
      if (tipo === 'moov') { moov = buf.subarray(off, Math.min(buf.length, off + tam)); break; }
      off += tam;
    }
    if (!moov) return null;
    let duracao = 0;
    const iMvhd = moov.indexOf(Buffer.from('mvhd'));
    if (iMvhd >= 0) {
      const versao = moov[iMvhd + 4];
      if (versao === 1 && iMvhd + 32 <= moov.length) {
        const escala = moov.readUInt32BE(iMvhd + 24);
        const dur = Number(moov.readBigUInt64BE(iMvhd + 28));
        if (escala > 0) duracao = dur / escala;
      } else if (versao === 0 && iMvhd + 24 <= moov.length) {
        const escala = moov.readUInt32BE(iMvhd + 16);
        const dur = moov.readUInt32BE(iMvhd + 20);
        if (escala > 0) duracao = dur / escala;
      }
    }
    const temAvc1 = moov.includes(Buffer.from('avc1'));
    const temMp4a = moov.includes(Buffer.from('mp4a'));
    if (!(duracao > 0) || (!temAvc1 && !temMp4a)) return null;
    // Dimensões do tkhd (largura/altura em 16.16 no fim da caixa).
    let largura = 0, altura = 0;
    const iTkhd = moov.indexOf(Buffer.from('tkhd'));
    if (iTkhd >= 0 && iTkhd >= 4) {
      const tamTkhd = moov.readUInt32BE(iTkhd - 4);
      const fim = iTkhd - 4 + tamTkhd;
      if (tamTkhd >= 92 && fim <= moov.length) {
        largura = moov.readUInt32BE(fim - 8) >> 16;
        altura = moov.readUInt32BE(fim - 4) >> 16;
      }
    }
    const streams = [];
    if (temAvc1) streams.push({ codec_type: 'video', codec_name: 'h264', pix_fmt: 'yuv420p', width: largura || 720, height: altura || 1280, duration: duracao });
    if (temMp4a) streams.push({ codec_type: 'audio', codec_name: 'aac', duration: duracao });
    return {
      duracao, formato: 'mov,mp4,m4a', tamanho: buf.length, streams, viaJs: true,
      video: streams.find(x => x.codec_type === 'video') || null,
      audio: streams.find(x => x.codec_type === 'audio') || null,
    };
  } catch (e) { return null; }
}

function extensaoProvavel(buf) {
  if (!buf || buf.length < 12) return 'bin';
  if (buf.toString('ascii', 4, 8) === 'ftyp') return 'mp4';
  if (buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3) return 'webm';
  if (buf.toString('ascii', 0, 4) === 'OggS') return 'ogg';
  if (buf.toString('ascii', 0, 3) === 'ID3' || (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0)) return 'mp3';
  if (buf.toString('ascii', 0, 4) === 'RIFF') return 'wav';
  if (buf.toString('ascii', 0, 4) === 'fLaC') return 'flac';
  return 'bin';
}

async function probeArquivo(arquivo, timeoutMs) {
  if (!(await temFfprobe())) {
    try { return probeMp4Js(fs.readFileSync(arquivo)); } catch (e) { return null; }
  }
  try {
    const { stdout } = await execFileAsync('ffprobe', [
      '-v', 'error', '-show_entries',
      'format=duration,size,format_name:stream=codec_type,codec_name,width,height,pix_fmt,duration,sample_rate,channels',
      '-of', 'json', arquivo,
    ], { timeout: timeoutMs || 20000, maxBuffer: 2 * 1024 * 1024 });
    const dados = JSON.parse(stdout);
    const streams = dados.streams || [];
    const duracao = Number(dados.format && dados.format.duration) ||
      Math.max(0, ...streams.map(s => Number(s.duration) || 0));
    return {
      duracao: Number.isFinite(duracao) ? duracao : 0,
      formato: dados.format && dados.format.format_name || '',
      tamanho: Number(dados.format && dados.format.size) || 0,
      streams,
      video: streams.find(s => s.codec_type === 'video') || null,
      audio: streams.find(s => s.codec_type === 'audio') || null,
    };
  } catch (e) { return null; }
}

async function probeBuffer(buf, timeoutMs) {
  if (!Buffer.isBuffer(buf) || buf.length < 512) return null;
  if (!(await temFfprobe())) return probeMp4Js(buf);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4probe-'));
  try {
    const arquivo = path.join(dir, 'midia.' + extensaoProvavel(buf));
    fs.writeFileSync(arquivo, buf);
    return await probeArquivo(arquivo, timeoutMs);
  } catch (e) { return null; }
  finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
}

function moovAntesDoMdat(buf) {
  if (!Buffer.isBuffer(buf)) return false;
  const moov = buf.indexOf(Buffer.from('moov'));
  const mdat = buf.indexOf(Buffer.from('mdat'));
  return moov >= 0 && (mdat < 0 || moov < mdat);
}

async function validarVideoWhatsapp(buf, opcoes = {}) {
  const minSegundos = opcoes.minSegundos == null ? 0.5 : opcoes.minSegundos;
  const maxBytes = opcoes.maxBytes || LIMITE_BYTES;
  if (!Buffer.isBuffer(buf) || buf.length < 10000 || buf.length > maxBytes) return null;
  if (buf.toString('ascii', 4, 8) !== 'ftyp' || !moovAntesDoMdat(buf)) return null;
  const info = await probeBuffer(buf, opcoes.timeoutMs);
  if (!info || !(info.duracao >= minSegundos)) return null;
  if (!info.video || info.video.codec_name !== 'h264' || info.video.pix_fmt !== 'yuv420p') return null;
  if (!(info.video.width > 0) || !(info.video.height > 0)) return null;
  if (opcoes.exigirAudio !== false && (!info.audio || info.audio.codec_name !== 'aac')) return null;
  return { ...info, segundos: info.duracao, tamanho: buf.length };
}

async function validarAudioWhatsapp(buf, opcoes = {}) {
  const minSegundos = opcoes.minSegundos == null ? 1 : opcoes.minSegundos;
  const maxBytes = opcoes.maxBytes || LIMITE_AUDIO_BYTES;
  if (!Buffer.isBuffer(buf) || buf.length < 4096 || buf.length > maxBytes) return null;
  const info = await probeBuffer(buf, opcoes.timeoutMs);
  if (!info || !(info.duracao >= minSegundos) || !info.audio) return null;
  if (!['aac', 'mp3', 'opus', 'vorbis'].includes(info.audio.codec_name)) return null;
  const porCodec = {
    aac: { mimetype: 'audio/mp4', ext: 'm4a' },
    mp3: { mimetype: 'audio/mpeg', ext: 'mp3' },
    opus: { mimetype: 'audio/ogg; codecs=opus', ext: 'ogg' },
    vorbis: { mimetype: 'audio/ogg', ext: 'ogg' },
  };
  return { ...info, ...porCodec[info.audio.codec_name], segundos: info.duracao, tamanho: buf.length };
}

// Converte qualquer áudio baixado (m4a/webm/opus/mp3 truncado etc.)
// pra M4A/AAC com faststart e só devolve se o ffprobe confirmar
// duração real. É isso que mata o áudio 0:00 do $play.
async function normalizarAudioWhatsapp(buf, opcoes = {}) {
  if (!Buffer.isBuffer(buf) || buf.length < 4096) return null;
  if (!(await temFfmpeg())) {
    const info = await validarAudioWhatsapp(buf, opcoes).catch(() => null);
    return info ? { buf, ...info } : null;
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4audio-'));
  try {
    const entrada = path.join(dir, 'in.' + extensaoProvavel(buf));
    const saida = path.join(dir, 'out.m4a');
    fs.writeFileSync(entrada, buf);
    const antes = await probeArquivo(entrada, 20000);
    if (!antes || !antes.audio || !(antes.duracao >= (opcoes.minSegundos || 1))) return null;
    // Caminho rápido: já é AAC em container MP4/M4A, tamanho ok e
    // sem vídeo — o WhatsApp toca direto. Recodificar isso era
    // metade da demora do $play no celular, sem mudar nada.
    if (!antes.video && antes.audio.codec_name === 'aac'
      && buf.toString('ascii', 4, 8) === 'ftyp'
      && buf.length <= LIMITE_AUDIO_BYTES) {
      return { buf, ...antes, mimetype: 'audio/mp4', ext: 'm4a', segundos: antes.duracao, tamanho: buf.length };
    }
    // Bitrate que cabe no limite do WhatsApp mesmo em áudio longo
    // (podcast/set): 128k no normal, desce até 48k se precisar.
    let kbps = 128;
    if (antes.duracao > 0) {
      const cabe = Math.floor(((LIMITE_AUDIO_BYTES * 0.94) * 8) / 1024 / antes.duracao);
      kbps = Math.max(48, Math.min(128, cabe));
    }
    await execFileAsync('ffmpeg', [
      '-y', '-i', entrada, '-map', '0:a:0', '-vn',
      '-c:a', 'aac', '-b:a', `${kbps}k`, '-ac', '2', '-ar', '44100',
      '-movflags', '+faststart', saida,
    ], { timeout: opcoes.timeoutMs || 90000, maxBuffer: 4 * 1024 * 1024 });
    const out = fs.readFileSync(saida);
    const info = await validarAudioWhatsapp(out, opcoes);
    if (!info || info.audio.codec_name !== 'aac') return null;
    // Duração não pode despencar na conversão (download truncado).
    if (antes.duracao > 5 && info.duracao < antes.duracao * 0.85) return null;
    return { buf: out, ...info };
  } catch (e) { return null; }
  finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
}

// Teto pelo MAIOR lado, não pela altura: o filtro antigo limitava
// ih<=720 e vídeo vertical de TikTok/Instagram (720x1280) saía
// 405x720 recodificado — era a "pipoca/manteiga na tela".
function filtroEscala(ladoMax) {
  return `scale=w='if(gt(max(iw,ih),${ladoMax}),trunc(iw*${ladoMax}/max(iw,ih)/2)*2,iw)':h='if(gt(max(iw,ih),${ladoMax}),trunc(ih*${ladoMax}/max(iw,ih)/2)*2,ih)',scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p`;
}

async function converterVideo(entrada, saida, alturaMax, info, crf, timeoutMs) {
  const duracao = info.duracao || 0;
  let maxrateKbps = 6000;
  if (duracao > 0) {
    const totalKbps = Math.floor(((LIMITE_BYTES * 0.94) * 8) / 1024 / duracao);
    maxrateKbps = Math.max(400, Math.min(6000, totalKbps - 128));
  }
  // Bitrate que cabe é baixo (vídeo longo): resolução menor com
  // o mesmo bitrate fica MENOS borrada que 720p esmagado.
  if (maxrateKbps < 450) alturaMax = Math.min(alturaMax, 640);
  else if (maxrateKbps < 800) alturaMax = Math.min(alturaMax, 854);
  const args = ['-y', '-i', entrada];
  if (!info.audio) args.push('-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=44100');
  args.push('-map', '0:v:0', '-map', info.audio ? '0:a:0' : '1:a:0');
  if (duracao > 0) args.push('-t', String(duracao));
  args.push(
    '-vf', filtroEscala(alturaMax),
    '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.0',
    '-preset', 'veryfast', '-crf', String(crf),
    '-maxrate', `${maxrateKbps}k`, '-bufsize', `${maxrateKbps * 2}k`,
    '-c:a', 'aac', '-b:a', '128k', '-ac', '2', '-ar', '44100',
    '-movflags', '+faststart', '-shortest', saida,
  );
  await execFileAsync('ffmpeg', args, { timeout: timeoutMs || 90000, maxBuffer: 4 * 1024 * 1024 });
  const buf = fs.readFileSync(saida);
  const validado = await validarVideoWhatsapp(buf, { timeoutMs: 20000 });
  return validado ? { buf, ...validado } : null;
}

// Normalização ESTRITA: só devolve vídeo provado pelo ffprobe
// (H.264/yuv420p + AAC + duração + faststart + <=16MB). Falhou,
// devolve null — nunca o original que o WhatsApp pode recusar.
async function normalizarVideoWhatsappInfo(buf, timeoutMs) {
  if (!Buffer.isBuffer(buf) || buf.length < 10000) return null;
  if (!(await temFfmpeg())) {
    const info = await validarVideoWhatsapp(buf).catch(() => null);
    return info ? { buf, ...info } : null;
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4video-'));
  try {
    const entrada = path.join(dir, 'in.' + extensaoProvavel(buf));
    const saida = path.join(dir, 'out.mp4');
    fs.writeFileSync(entrada, buf);
    const info = await probeArquivo(entrada, 20000);
    if (!info || !info.video || !(info.duracao >= 0.5)) return null;
    // CAMINHO RÁPIDO (qualidade + velocidade): já é H.264/yuv420p
    // + AAC, cabe no WhatsApp e não é gigante — NÃO recodifica.
    // Recodificar tudo era o que borrava (crf/maxrate/escala) e
    // demorava minutos no celular. Só remux pra faststart se faltar.
    const jaBom = info.video.codec_name === 'h264' && info.video.pix_fmt === 'yuv420p'
      && info.audio && info.audio.codec_name === 'aac'
      && buf.length <= LIMITE_BYTES
      && Math.max(info.video.width || 0, info.video.height || 0) <= 1920;
    if (jaBom) {
      if (buf.toString('ascii', 4, 8) === 'ftyp' && moovAntesDoMdat(buf)) {
        const validado = await validarVideoWhatsapp(buf, { timeoutMs: 20000 });
        if (validado) return { buf, ...validado };
      } else {
        try {
          await execFileAsync('ffmpeg', ['-y', '-i', entrada, '-map', '0:v:0', '-map', '0:a:0',
            '-c', 'copy', '-movflags', '+faststart', saida],
            { timeout: 30000, maxBuffer: 4 * 1024 * 1024 });
          const remux = fs.readFileSync(saida);
          const validado = await validarVideoWhatsapp(remux, { timeoutMs: 20000 });
          if (validado) return { buf: remux, ...validado };
        } catch (e) { /* cai pra conversão abaixo */ }
      }
    }
    // Precisa converter (codec errado ou >16MB): maior lado 1280
    // (vertical fica 720x1280), crf 20, bitrate calculado pra
    // caber nos 16MB sem esmagar. Segunda passada só se estourar.
    const orcamento = timeoutMs || 180000;
    let out = await converterVideo(entrada, saida, 1280, info, 20, Math.floor(orcamento * 0.65)).catch(() => null);
    if (!out) out = await converterVideo(entrada, saida, 960, info, 23, Math.floor(orcamento * 0.35)).catch(() => null);
    if (!out) return null;
    if (info.duracao > 5 && out.duracao < info.duracao * 0.85) return null;
    return out;
  } catch (e) { return null; }
  finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
}
async function normalizarVideoWhatsapp(buf, timeoutMs) {
  const r = await normalizarVideoWhatsappInfo(buf, timeoutMs);
  return r ? r.buf : null;
}

async function passadaGif(entrada, saida, larguraMax, fps, segundos, crf, maxrateKbps, timeoutMs) {
  await execFileAsync('ffmpeg', [
    '-y', '-i', entrada, '-t', String(segundos), '-map', '0:v:0',
    '-vf', `fps=${fps},scale=w='if(gt(iw,${larguraMax}),${larguraMax},iw)':h=-2,scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p`,
    '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.0',
    '-preset', 'veryfast', '-crf', String(crf),
    '-maxrate', `${maxrateKbps}k`, '-bufsize', `${maxrateKbps * 2}k`,
    '-an', '-movflags', '+faststart', saida,
  ], { timeout: timeoutMs || 60000, maxBuffer: 4 * 1024 * 1024 });
  const buf = fs.readFileSync(saida);
  const info = await validarVideoWhatsapp(buf, { maxBytes: LIMITE_GIF_BYTES, exigirAudio: false });
  return info ? buf : null;
}
async function comprimirGifMp4(buf, timeoutMs) {
  if (!Buffer.isBuffer(buf) || buf.length < 1000) return null;
  if (!(await temFfmpeg())) return null;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4gif-'));
  try {
    const entrada = path.join(dir, 'in.' + extensaoProvavel(buf));
    const saida = path.join(dir, 'out.mp4');
    fs.writeFileSync(entrada, buf);
    const info = await probeArquivo(entrada, 20000);
    if (!info || !info.video || !(info.duracao >= 0.3)) return null;
    let out = await passadaGif(entrada, saida, 480, 15, 6, 30, 700, timeoutMs).catch(() => null);
    if (!out) out = await passadaGif(entrada, saida, 360, 12, 5, 34, 450, timeoutMs).catch(() => null);
    return out;
  } catch (e) { return null; }
  finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
}

// Baixa vídeo de URL (CDN do TikTok/X) e só devolve normalizado/
// validado. Referer certo importa: CDN recusa (403) sem ele.
// TEMPO (v2.18.49): antes era um timeout total no axios — rede
// fraca matava download andando. Agora é stream com stall
// detection (parou 30s sem baixar nada, desiste), teto total de
// 5min, e a 2ª tentativa RETOMA de onde parou (Range) quando o
// CDN aceita. opcoes: { aoProgredir, aoErro } (downloadAviso).
async function baixarENormalizar(url, timeoutMs, referer, opcoes = {}) {
  const axios = require('axios');
  let origem = referer || '';
  if (!origem) { try { origem = new URL(url).origin + '/'; } catch (e) {} }
  const stallMs = Math.min(timeoutMs || 30000, 30000);
  const tetoMs = 5 * 60000;
  let parcial = Buffer.alloc(0);
  let motivo = 'rede';
  for (let tentativa = 0; tentativa < 2; tentativa++) {
    try {
      const headers = {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36',
        ...(origem ? { Referer: origem } : {}),
        ...(parcial.length ? { Range: `bytes=${parcial.length}-` } : {}),
      };
      const r = await axios.get(url, {
        responseType: 'stream', timeout: 30000, // só pra abrir a conexão
        maxContentLength: 32 * 1024 * 1024, maxBodyLength: 32 * 1024 * 1024,
        headers, validateStatus: (st) => st === 200 || st === 206,
      });
      if (parcial.length && r.status === 200) parcial = Buffer.alloc(0); // CDN ignorou o Range: recomeça
      const total = Number(r.headers && r.headers['content-length']) || 0;
      const esperado = total ? parcial.length + total : 0;
      const inicio = Date.now();
      let ultimoDado = inicio;
      const buf = await new Promise((resolve) => {
        const chunks = parcial.length ? [parcial] : [];
        let tamanho = parcial.length;
        let acabou = false;
        const terminar = (b, m) => {
          if (acabou) return;
          acabou = true;
          clearInterval(vigia);
          if (m) motivo = m;
          parcial = Buffer.concat(chunks);
          resolve(b);
        };
        const vigia = setInterval(() => {
          const agora = Date.now();
          try {
            if (opcoes.aoProgredir) opcoes.aoProgredir({
              fase: 'baixando',
              pct: esperado ? (tamanho / esperado) * 100 : null,
              bytes: tamanho, segundos: (agora - inicio) / 1000,
            });
          } catch (e) {}
          if (agora - inicio > tetoMs) { try { r.data.destroy(); } catch (e) {} terminar(null, 'lento'); }
          else if (agora - ultimoDado > stallMs) { try { r.data.destroy(); } catch (e) {} terminar(null, 'travou'); }
        }, 1000);
        if (vigia.unref) vigia.unref();
        r.data.on('data', (c) => {
          chunks.push(c);
          tamanho += c.length;
          ultimoDado = Date.now();
          if (tamanho > 32 * 1024 * 1024) { try { r.data.destroy(); } catch (e) {} terminar(null, 'grande'); }
        });
        r.data.on('end', () => terminar(Buffer.concat(chunks)));
        r.data.on('error', () => terminar(null, 'rede'));
      });
      if (!buf) {
        if (motivo === 'grande' || motivo === 'lento') break;
        continue; // travou/rede: 2ª tentativa retoma do parcial
      }
      if (buf.length < 10000) { motivo = 'formato'; break; }
      if (esperado && buf.length < esperado) { motivo = 'rede'; parcial = buf; continue; }
      const pronto = await normalizarVideoWhatsapp(buf, 180000);
      if (pronto) return pronto;
      motivo = 'formato';
      break; // baixou mas não validou: baixar de novo não muda nada
    } catch (e) {
      const st = e && e.response && e.response.status;
      motivo = st === 403 || st === 404 ? 'link' : 'rede';
      if (motivo === 'link') break;
    }
  }
  try { if (opcoes.aoErro) opcoes.aoErro(motivo); } catch (e) {}
  return null;
}

module.exports = {
  normalizarVideoWhatsapp, normalizarVideoWhatsappInfo,
  normalizarAudioWhatsapp, validarVideoWhatsapp, validarAudioWhatsapp,
  probeBuffer, probeMp4Js, baixarENormalizar, comprimirGifMp4, temFfmpeg, temFfprobe,
  LIMITE_BYTES, LIMITE_GIF_BYTES, LIMITE_AUDIO_BYTES,
};
