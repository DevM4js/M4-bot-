// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// M4 BOT — download de áudio/vídeo do YouTube ($play, $playvideo, $mp3, $youtube).
// Principal: yt-dlp (programa externo, atualizado sempre — o YouTube
// não bloqueia fácil). Plano B: @distube/ytdl-core, se o yt-dlp não
// estiver instalado ou falhar.
// Qualquer falha retorna null — nunca lança exceção pra fora.
const { execFile } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const LIMITE_AUDIO = 15 * 1024 * 1024; // 15MB
const LIMITE_VIDEO = 30 * 1024 * 1024; // 30MB
const TIMEOUT_AUDIO = 60000; // 60s
const TIMEOUT_VIDEO = 90000; // 90s

function urlValida(url) {
  if (!url || typeof url !== 'string') return false;
  return /^(https?:\/\/)?(www\.|m\.|music\.)?(youtube\.com\/(watch\?[^#]*v=|shorts\/|live\/|embed\/)|youtu\.be\/)[\w-]{4,}/i.test(url.trim());
}

// Baixa com o yt-dlp para um arquivo temporário e devolve o Buffer.
// Sem yt-dlp instalado (ENOENT), com erro, arquivo vazio ou grande
// demais: devolve null e quem chamou tenta o plano B.
function viaYtDlp(url, formato, limite, timeoutMs) {
  return new Promise((resolve) => {
    let dir = null;
    const limpar = () => { try { if (dir) fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} };
    try {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4yt-'));
    } catch (e) { return resolve(null); }
    const saida = path.join(dir, 'midia.%(ext)s');
    const args = ['--no-playlist', '--no-warnings', '-f', formato, '-o', saida, '--', url];
    try {
      execFile('yt-dlp', args, { timeout: timeoutMs, maxBuffer: 4 * 1024 * 1024 }, (err) => {
        try {
          if (err) { limpar(); return resolve(null); }
          const arquivos = fs.readdirSync(dir).filter((a) => !a.endsWith('.part'));
          if (!arquivos.length) { limpar(); return resolve(null); }
          const arq = path.join(dir, arquivos[0]);
          const st = fs.statSync(arq);
          if (!st.size || st.size > limite) { limpar(); return resolve(null); }
          const buf = fs.readFileSync(arq);
          limpar();
          resolve(buf.length ? buf : null);
        } catch (e) { limpar(); resolve(null); }
      });
    } catch (e) { limpar(); resolve(null); }
  });
}

// Coleta um stream até o fim, com teto de tamanho e de tempo.
// Passou do teto, demorou demais ou deu erro: devolve null.
function coletar(stream, limite, timeoutMs) {
  return new Promise((resolve) => {
    const chunks = [];
    let tamanho = 0;
    let acabou = false;
    const terminar = (buf) => { if (!acabou) { acabou = true; clearTimeout(timer); resolve(buf); } };
    const timer = setTimeout(() => { try { stream.destroy(); } catch (e) {} terminar(null); }, timeoutMs);
    stream.on('data', (c) => {
      chunks.push(c);
      tamanho += c.length;
      if (tamanho > limite) { try { stream.destroy(); } catch (e) {} terminar(null); }
    });
    stream.on('end', () => {
      const buf = Buffer.concat(chunks);
      terminar(buf.length ? buf : null);
    });
    stream.on('error', () => terminar(null));
  });
}

// Junta vídeo e áudio separados num mp4 só, com ffmpeg (sem recodificar).
// Sem ffmpeg ou com erro: devolve null.
function juntarComFfmpeg(bufVideo, bufAudio, limite) {
  return new Promise((resolve) => {
    let dir = null;
    const limpar = () => { try { if (dir) fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} };
    try {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4yt-'));
      const arqV = path.join(dir, 'video.mp4');
      const arqA = path.join(dir, 'audio.m4a');
      const arqS = path.join(dir, 'saida.mp4');
      fs.writeFileSync(arqV, bufVideo);
      fs.writeFileSync(arqA, bufAudio);
      execFile('ffmpeg', ['-y', '-i', arqV, '-i', arqA, '-c', 'copy', '-movflags', '+faststart', arqS],
        { timeout: 60000, maxBuffer: 4 * 1024 * 1024 }, (err) => {
          try {
            if (err) { limpar(); return resolve(null); }
            const st = fs.statSync(arqS);
            if (!st.size || st.size > limite) { limpar(); return resolve(null); }
            const buf = fs.readFileSync(arqS);
            limpar();
            resolve(buf.length ? buf : null);
          } catch (e) { limpar(); resolve(null); }
        });
    } catch (e) { limpar(); resolve(null); }
  });
}

// Plano B: @distube/ytdl-core (fork mantido do ytdl-core, API v5).
async function viaYtdlCore(url, tipo, limite, timeoutMs) {
  try {
    const { Ytdl, Quality } = require('@distube/ytdl-core');
    const yt = new Ytdl();
    const info = await Promise.race([
      yt.getInfo(url),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout getInfo')), 30000)),
    ]);
    if (tipo === 'audio') {
      const stream = yt.download(info, { quality: Quality.HighestAudio, filter: { hasAudio: true, hasVideo: false } });
      return await coletar(stream, limite, timeoutMs);
    }
    // Vídeo: mp4 com áudio+vídeo, qualidade média (até 480p se tiver).
    const formatos = info.formats || [];
    const progressivo = formatos.some((f) => f.hasAudio && f.hasVideo && f.container === 'mp4' && !f.isOtf && !f.isHLS);
    if (progressivo) {
      const stream = yt.download(info, {
        quality: Quality.Highest,
        filter: [
          (f) => f.hasAudio && f.hasVideo && f.container === 'mp4' && (f.height || 0) <= 480,
          (f) => f.hasAudio && f.hasVideo && f.container === 'mp4',
        ],
      });
      return await coletar(stream, limite, timeoutMs);
    }
    // O YouTube quase não entrega mais vídeo+áudio juntos: baixa os dois
    // separados (vídeo mp4 até 480p + melhor áudio) e junta com ffmpeg.
    const videos = formatos.filter((f) => f.hasVideo && !f.hasAudio && f.container === 'mp4' && !f.isOtf && !f.isHLS);
    const audios = formatos.filter((f) => f.hasAudio && !f.hasVideo && !f.isOtf && !f.isHLS);
    if (!videos.length || !audios.length) return null;
    videos.sort((a, b) => (a.height || 0) - (b.height || 0));
    const ate480 = videos.filter((f) => (f.height || 0) <= 480);
    const candidatos = ate480.length ? ate480 : videos;
    const h264 = candidatos.filter((f) => String(f.videoCodec || '').startsWith('avc1'));
    const fmtVideo = h264.length ? h264[h264.length - 1] : candidatos[candidatos.length - 1];
    audios.sort((a, b) => (b.audioBitrate || 0) - (a.audioBitrate || 0));
    const fmtAudio = audios.find((f) => f.container === 'mp4') || audios[0];
    const bufVideo = await coletar(yt.download(info, { format: fmtVideo }), limite, timeoutMs);
    if (!bufVideo) return null;
    const bufAudio = await coletar(yt.download(info, { format: fmtAudio }), LIMITE_AUDIO, timeoutMs);
    if (!bufAudio) return null;
    return await juntarComFfmpeg(bufVideo, bufAudio, limite);
  } catch (e) { return null; }
}

async function baixarAudio(url) {
  if (!urlValida(url)) return null;
  try {
    const buf = await viaYtDlp(url, 'bestaudio[ext=m4a]/bestaudio', LIMITE_AUDIO, TIMEOUT_AUDIO);
    if (buf) return buf;
    return await viaYtdlCore(url, 'audio', LIMITE_AUDIO, TIMEOUT_AUDIO);
  } catch (e) { return null; }
}

async function baixarVideo(url) {
  if (!urlValida(url)) return null;
  try {
    const buf = await viaYtDlp(url, 'best[ext=mp4][height<=480]/best[height<=480]/best', LIMITE_VIDEO, TIMEOUT_VIDEO);
    if (buf) return buf;
    return await viaYtdlCore(url, 'video', LIMITE_VIDEO, TIMEOUT_VIDEO);
  } catch (e) { return null; }
}

// Download generico via yt-dlp (Facebook, Kwai, SoundCloud, Instagram,
// TikTok, X e outros sites suportados). Devolve {buf, tipo, ext} ou null.
function viaYtDlpInfo(url, formato, limite, timeoutMs) {
  return new Promise((resolve) => {
    let dir = null;
    const limpar = () => { try { if (dir) fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} };
    try { dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4dl-')); } catch (e) { return resolve(null); }
    const saida = path.join(dir, 'midia.%(ext)s');
    try {
      execFile('yt-dlp', ['--no-playlist', '--no-warnings', '-f', formato, '-o', saida, '--', url],
        { timeout: timeoutMs, maxBuffer: 4 * 1024 * 1024 }, (err) => {
          try {
            if (err) { limpar(); return resolve(null); }
            const arquivos = fs.readdirSync(dir).filter((a) => !a.endsWith('.part'));
            if (!arquivos.length) { limpar(); return resolve(null); }
            const arq = path.join(dir, arquivos[0]);
            const st = fs.statSync(arq);
            if (!st.size || st.size > limite) { limpar(); return resolve(null); }
            const buf = fs.readFileSync(arq);
            const ext = (arquivos[0].split('.').pop() || '').toLowerCase();
            limpar();
            resolve(buf.length ? { buf, ext } : null);
          } catch (e) { limpar(); resolve(null); }
        });
    } catch (e) { limpar(); resolve(null); }
  });
}
async function baixarGenerico(url) {
  if (!url || !/^https?:\/\//i.test(String(url).trim())) return null;
  try {
    const r = await viaYtDlpInfo(String(url).trim(),
      'best[ext=mp4][height<=720]/best[height<=720]/bestaudio/best', LIMITE_VIDEO, TIMEOUT_VIDEO);
    if (!r) return null;
    const audio = ['mp3','m4a','opus','ogg','wav','aac','flac'].includes(r.ext);
    return { buf: r.buf, ext: r.ext, tipo: audio ? 'audio' : 'video' };
  } catch (e) { return null; }
}
module.exports = { baixarAudio, baixarVideo, baixarGenerico, urlValida };
