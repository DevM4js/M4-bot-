// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Normaliza vídeo pro formato que o WhatsApp abre sem reclamar:
// MP4 H.264, yuv420p, faststart (moov no início, começa a tocar na
// hora), no máximo 720p, áudio AAC e tamanho mirando abaixo de 16MB.
// Vídeo com pixel format exótico (yuv444), moov no fim do arquivo ou
// resolução gigante é o clássico "não abre / algo errado com o
// arquivo de vídeo" no WhatsApp.
// Sem ffmpeg ou se a conversão falhar, devolve null e quem chamou
// manda o original — nunca piora o que já funcionava.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const execFileAsync = promisify(execFile);

const LIMITE_BYTES = 16 * 1024 * 1024;
let ffmpegOK = null;

async function temFfmpeg() {
  if (ffmpegOK !== null) return ffmpegOK;
  try { await execFileAsync('ffmpeg', ['-version'], { timeout: 5000 }); ffmpegOK = true; }
  catch (e) { ffmpegOK = false; }
  return ffmpegOK;
}

async function duracaoSegundos(arquivo) {
  try {
    const { stdout } = await execFileAsync('ffprobe', [
      '-v', 'error', '-show_entries', 'format=duration',
      '-of', 'default=noprint_wrappers=1:nokey=1', arquivo,
    ], { timeout: 15000 });
    const d = parseFloat(String(stdout).trim());
    return Number.isFinite(d) && d > 0 ? d : 0;
  } catch (e) { return 0; }
}

function filtroEscala(alturaMax) {
  // Reduz só se passar da altura máxima, mantém proporção e garante
  // largura/altura pares (exigência do H.264 yuv420p).
  return `scale=w='if(gt(ih,${alturaMax}),trunc(iw*${alturaMax}/ih/2)*2,iw)':h='if(gt(ih,${alturaMax}),${alturaMax},ih)',scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p`;
}

async function converter(entrada, saida, alturaMax, duracao, crf, timeoutMs) {
  // Bitrate calculado pra caber no limite quando a duração é conhecida.
  let maxrateKbps = 2500;
  if (duracao > 0) {
    const totalKbps = Math.floor(((LIMITE_BYTES * 0.94) * 8) / 1024 / duracao);
    maxrateKbps = Math.max(300, Math.min(2500, totalKbps - 96));
  }
  await execFileAsync('ffmpeg', [
    '-y', '-i', entrada,
    '-map', '0:v:0', '-map', '0:a?',
    '-vf', filtroEscala(alturaMax),
    '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.0',
    '-preset', 'veryfast', '-crf', String(crf),
    '-maxrate', `${maxrateKbps}k`, '-bufsize', `${maxrateKbps * 2}k`,
    '-c:a', 'aac', '-b:a', '96k', '-ac', '2',
    '-movflags', '+faststart',
    saida,
  ], { timeout: timeoutMs||90000 });
  const buf = fs.readFileSync(saida);
  if (buf.length < 1000 || buf.toString('ascii', 4, 8) !== 'ftyp') return null;
  return buf;
}

async function normalizarVideoWhatsapp(buf, timeoutMs) {
  if (!buf || buf.length < 1000) return null;
  if (!(await temFfmpeg())) return null;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4video-'));
  try {
    const entrada = path.join(dir, 'in.mp4');
    const saida = path.join(dir, 'out.mp4');
    fs.writeFileSync(entrada, buf);
    const duracao = await duracaoSegundos(entrada);
    let out = await converter(entrada, saida, 720, duracao, 23, timeoutMs);
    if (out && out.length > LIMITE_BYTES) {
      // Ainda grande: segunda passada menor (480p, mais compressão).
      const menor = await converter(entrada, saida, 480, duracao, 28, timeoutMs).catch(() => null);
      if (menor) out = menor;
    }
    if (!out) return null;
    // Nunca piorar: se o original já cabia e o convertido estourou o
    // limite, fica com o original. Se o original era gigante e o
    // convertido é menor, o convertido é melhor mesmo acima do alvo.
    if (out.length > LIMITE_BYTES && buf.length <= LIMITE_BYTES) return null;
    if (out.length > LIMITE_BYTES && out.length >= buf.length) return null;
    return out;
  } catch (e) {
    return null;
  } finally {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
  }
}

// GIF de verdade pro WhatsApp: MP4 curtinho em loop (gifPlayback),
// leve e abrindo sozinho — nada de vídeo pesado pra baixar.
// Corta em poucos segundos, largura máxima ~480px, sem áudio,
// fps baixo e bitrate limitado, mirando abaixo de 2MB. Se a
// primeira passada passar do alvo, tenta menor ainda. Se mesmo
// assim não couber (ou não tiver ffmpeg), devolve null e quem
// chamou cai pra próxima fonte — nunca manda o arquivo pesado.
const LIMITE_GIF_BYTES = 2 * 1024 * 1024;
async function passadaGif(entrada, saida, larguraMax, fps, segundos, crf, maxrateKbps, timeoutMs) {
  await execFileAsync('ffmpeg', [
    '-y', '-i', entrada,
    '-t', String(segundos),
    '-map', '0:v:0',
    '-vf', `fps=${fps},scale=w='if(gt(iw,${larguraMax}),${larguraMax},iw)':h=-2,scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p`,
    '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.0',
    '-preset', 'veryfast', '-crf', String(crf),
    '-maxrate', `${maxrateKbps}k`, '-bufsize', `${maxrateKbps * 2}k`,
    '-an', '-movflags', '+faststart',
    saida,
  ], { timeout: timeoutMs || 60000 });
  const buf = fs.readFileSync(saida);
  if (buf.length < 1000 || buf.toString('ascii', 4, 8) !== 'ftyp') return null;
  return buf;
}
async function comprimirGifMp4(buf, timeoutMs) {
  if (!buf || buf.length < 1000) return null;
  if (!(await temFfmpeg())) return null;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4gif-'));
  try {
    const entrada = path.join(dir, 'in.bin');
    const saida = path.join(dir, 'out.mp4');
    fs.writeFileSync(entrada, buf);
    let out = await passadaGif(entrada, saida, 480, 15, 6, 30, 700, timeoutMs).catch(() => null);
    if (out && out.length > LIMITE_GIF_BYTES) {
      const menor = await passadaGif(entrada, saida, 360, 12, 5, 34, 450, timeoutMs).catch(() => null);
      if (menor) out = menor;
    }
    if (!out || out.length > LIMITE_GIF_BYTES) return null;
    return out;
  } catch (e) {
    return null;
  } finally {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
  }
}

// Baixa um vídeo de uma URL, confere se é MP4 e normaliza.
// Devolve buffer pronto pra enviar ou null (quem chamou decide o
// fallback, ex. mandar a URL direto).
async function baixarENormalizar(url) {
  try {
    const axios = require('axios');
    const r = await axios.get(url, {
      responseType: 'arraybuffer', timeout: 60000,
      maxContentLength: 32 * 1024 * 1024, maxBodyLength: 32 * 1024 * 1024,
      headers: { 'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36' },
    });
    const buf = Buffer.from(r.data);
    if (buf.length < 10000 || buf.toString('ascii', 4, 8) !== 'ftyp') return null;
    return (await normalizarVideoWhatsapp(buf).catch(() => null)) || buf;
  } catch (e) { return null; }
}

module.exports = { normalizarVideoWhatsapp, baixarENormalizar, comprimirGifMp4, temFfmpeg, LIMITE_BYTES, LIMITE_GIF_BYTES };
