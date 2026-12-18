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
const { normalizarAudioWhatsapp, normalizarVideoWhatsappInfo } = require('./video');

const LIMITE_AUDIO = 25 * 1024 * 1024; // 25MB bruto (normaliza/comprime depois)
const LIMITE_VIDEO = 30 * 1024 * 1024; // 30MB
const TIMEOUT_AUDIO = 60000; // 60s
const TIMEOUT_VIDEO = 90000; // 90s

function urlValida(url) {
  if (!url || typeof url !== 'string') return false;
  return /^(https?:\/\/)?(www\.|m\.|music\.)?(youtube\.com\/(watch\?[^#]*v=|shorts\/|live\/|embed\/|clip\/|v\/)|youtu\.be\/)[\w-]{4,}/i.test(url.trim());
}

// Baixa com o yt-dlp para um arquivo temporário e devolve o Buffer.
// Sem yt-dlp instalado (ENOENT), com erro, arquivo vazio ou grande
// demais: devolve null e quem chamou tenta o plano B.
const UA = 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36';
function argsYtDlp(formato, saida, url, extras) {
  return ['--no-playlist', '--no-warnings', '--socket-timeout', '20',
    '--retries', '3', '--fragment-retries', '3', '--concurrent-fragments', '4',
    '--merge-output-format', 'mp4', '--user-agent', UA,
    ...(extras || []), '-f', formato, '-o', saida, '--', url];
}
function logErroYtDlp(err) {
  // Motivo real no terminal (sem despejar a URL): é o que separa
  // "site bloqueou" de "yt-dlp velho/sem ffmpeg pra mesclar".
  try {
    const txt = String((err && (err.stderr || err.message)) || '');
    const linha = txt.split('\n').map(l => l.trim()).filter(Boolean)
      .find(l => /ERROR|error/.test(l)) || txt.split('\n')[0];
    if (linha) console.log('⚠️ yt-dlp:', linha.slice(0, 200));
  } catch (e) {}
}
const EXT_MIDIA = ['mp4','webm','mkv','mov','m4a','mp3','opus','ogg','wav','aac','flac'];
function maiorArquivoMidia(dir) {
  const arquivos = fs.readdirSync(dir)
    .filter(a => !a.endsWith('.part') && !a.endsWith('.ytdl'))
    .map(a => ({ nome: a, caminho: path.join(dir, a) }))
    .filter(a => { try { return fs.statSync(a.caminho).isFile(); } catch (e) { return false; } });
  if (!arquivos.length) return null;
  // Maior arquivo de mídia (arquivos[0] podia ser thumb/.info.json
  // ou o áudio separado quando a mescla falhava).
  const midias = arquivos.filter(a => EXT_MIDIA.includes((a.nome.split('.').pop() || '').toLowerCase()));
  const lista = (midias.length ? midias : arquivos)
    .map(a => ({ ...a, tamanho: fs.statSync(a.caminho).size }))
    .sort((a, b) => b.tamanho - a.tamanho);
  return lista[0] || null;
}

function viaYtDlp(url, formato, limite, timeoutMs, extras) {
  return new Promise((resolve) => {
    let dir = null;
    const limpar = () => { try { if (dir) fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} };
    try {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4yt-'));
    } catch (e) { return resolve(null); }
    const saida = path.join(dir, 'midia.%(ext)s');
    try {
      execFile('yt-dlp', argsYtDlp(formato, saida, url, extras), { timeout: timeoutMs, maxBuffer: 4 * 1024 * 1024 }, (err) => {
        try {
          if (err) { logErroYtDlp(err); limpar(); return resolve(null); }
          const achado = maiorArquivoMidia(dir);
          if (!achado) { limpar(); return resolve(null); }
          const st = fs.statSync(achado.caminho);
          if (!st.size || st.size > limite) { limpar(); return resolve(null); }
          const buf = fs.readFileSync(achado.caminho);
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

// Áudio só sai daqui normalizado e provado (M4A/AAC, duração real).
// Fonte entregou truncado/WebM/0:00: descarta e tenta a próxima.
async function baixarAudioInfo(url) {
  if (!urlValida(url)) return null;
  const tentativas = [
    () => viaYtDlp(url, 'bestaudio[ext=m4a]/bestaudio[ext=mp4]/bestaudio', LIMITE_AUDIO, TIMEOUT_AUDIO),
    // Cliente Android costuma furar o bloqueio que o web leva;
    // se o yt-dlp for velho e recusar o argumento, cai pra próxima.
    () => viaYtDlp(url, 'bestaudio/best', LIMITE_AUDIO, TIMEOUT_AUDIO,
      ['--extractor-args', 'youtube:player_client=android,web']),
    () => viaYtdlCore(url, 'audio', LIMITE_AUDIO, TIMEOUT_AUDIO),
    () => viaYtDlp(url, 'bestaudio/best', LIMITE_AUDIO, TIMEOUT_AUDIO,
      ['--extractor-args', 'youtube:player_client=ios,web']),
  ];
  for (const tentar of tentativas) {
    try {
      const bruto = await tentar();
      if (!bruto) continue;
      const pronto = await normalizarAudioWhatsapp(bruto, { timeoutMs: 90000 });
      if (pronto) return pronto;
      console.log('⚠️ $play: áudio baixado não validou (truncado/formato/duração), tentando outra fonte.');
    } catch (e) {}
  }
  return null;
}
async function baixarAudio(url) {
  const r = await baixarAudioInfo(url);
  return r ? r.buf : null;
}

// Vídeo idem: H.264/yuv420p + AAC + faststart + duração provados.
async function baixarVideoInfo(url) {
  if (!urlValida(url)) return null;
  const tentativas = [
    () => viaYtDlp(url, 'bv*[height<=720][ext=mp4]+ba[ext=m4a]/bv*[height<=720]+ba/b[height<=720]/b', LIMITE_VIDEO, TIMEOUT_VIDEO),
    () => viaYtdlCore(url, 'video', LIMITE_VIDEO, TIMEOUT_VIDEO),
    () => viaYtDlp(url, 'bv*[height<=480]+ba/b[height<=480]/b', LIMITE_VIDEO, TIMEOUT_VIDEO),
  ];
  for (const tentar of tentativas) {
    try {
      const bruto = await tentar();
      if (!bruto) continue;
      const pronto = await normalizarVideoWhatsappInfo(bruto, 90000);
      if (pronto) return { ...pronto, mimetype: 'video/mp4', ext: 'mp4', tipo: 'video' };
      console.log('⚠️ vídeo do YouTube não validou (codec/duração/arquivo), tentando outra fonte.');
    } catch (e) {}
  }
  return null;
}
async function baixarVideo(url) {
  const r = await baixarVideoInfo(url);
  return r ? r.buf : null;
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
      execFile('yt-dlp', argsYtDlp(formato, saida, url),
        { timeout: timeoutMs, maxBuffer: 4 * 1024 * 1024 }, (err) => {
          try {
            if (err) { logErroYtDlp(err); limpar(); return resolve(null); }
            const achado = maiorArquivoMidia(dir);
            if (!achado) { limpar(); return resolve(null); }
            const st = fs.statSync(achado.caminho);
            if (!st.size || st.size > limite) { limpar(); return resolve(null); }
            const buf = fs.readFileSync(achado.caminho);
            const ext = (achado.nome.split('.').pop() || '').toLowerCase();
            limpar();
            resolve(buf.length ? { buf, ext } : null);
          } catch (e) { limpar(); resolve(null); }
        });
    } catch (e) { limpar(); resolve(null); }
  });
}
// Dados do link (título, duração, autor, capa) sem baixar a mídia:
// é o que deixa a legenda bonita em $baixar/$instagram/etc.
// Falhou ou demorou: null, e o download segue sem legenda rica.
function infoMidia(url) {
  return new Promise((resolve) => {
    if (!url || !/^https?:\/\//i.test(String(url).trim())) return resolve(null);
    try {
      execFile('yt-dlp', ['--no-playlist', '--no-warnings', '--socket-timeout', '15',
        '--skip-download', '-J', '--user-agent', UA, '--', String(url).trim()],
        { timeout: 30000, maxBuffer: 8 * 1024 * 1024 }, (err, stdout) => {
          try {
            if (err || !stdout) return resolve(null);
            const d = JSON.parse(stdout);
            const e = (d.entries && d.entries[0]) || d;
            resolve({
              titulo: e.title || e.fulltitle || '',
              duracao: Number(e.duration) || 0,
              autor: e.uploader || e.channel || e.artist || '',
              thumbnail: e.thumbnail || '',
              site: e.extractor_key || e.extractor || '',
            });
          } catch (ex) { resolve(null); }
        });
    } catch (e) { resolve(null); }
  });
}
// Busca no YouTube pelo próprio yt-dlp (reserva quando o
// yt-search falha ou volta vazio no celular).
function buscarYoutube(consulta, limite) {
  return new Promise((resolve) => {
    const q = String(consulta || '').trim();
    if (!q) return resolve([]);
    try {
      execFile('yt-dlp', ['--no-warnings', '--socket-timeout', '15', '--flat-playlist',
        '-J', '--user-agent', UA, '--', 'ytsearch' + (limite || 5) + ':' + q],
        { timeout: 30000, maxBuffer: 8 * 1024 * 1024 }, (err, stdout) => {
          try {
            if (err || !stdout) return resolve([]);
            const d = JSON.parse(stdout);
            const entradas = (d.entries || []).filter(e => e && (e.url || e.id));
            resolve(entradas.map(e => ({
              title: e.title || 'Música',
              url: e.url && /^https?:/.test(e.url) ? e.url : 'https://www.youtube.com/watch?v=' + e.id,
              timestamp: e.duration ? fmtDuracao(e.duration) : '',
              duration: Number(e.duration) || 0,
              views: e.view_count || 0,
              author: { name: e.uploader || e.channel || '' },
              thumbnail: e.thumbnail || (e.thumbnails && e.thumbnails[0] && e.thumbnails[0].url) || '',
              description: e.description || '',
            })));
          } catch (ex) { resolve([]); }
        });
    } catch (e) { resolve([]); }
  });
}
function fmtDuracao(seg) {
  const s = Math.round(Number(seg) || 0);
  if (!s) return '';
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  const mm = h ? String(m).padStart(2, '0') : String(m);
  return `${h ? h + ':' : ''}${mm}:${String(r).padStart(2, '0')}`;
}

// modo: 'audio' força sair só o áudio (mesmo de link de vídeo),
// 'video' força vídeo, sem modo sai o que o link tiver.
async function baixarGenerico(url, opcoes = {}) {
  if (!url || !/^https?:\/\//i.test(String(url).trim())) return null;
  const alvo = String(url).trim();
  const modo = opcoes.modo || '';
  // Várias tentativas de formato: sites como Reddit/Twitch/
  // Instagram/TikTok muitas vezes só entregam vídeo e áudio
  // SEPARADOS — o formato antigo ('best[...]') falhava ou pegava
  // só um pedaço, e o download "dava erro" sem baixar nada.
  const formatos = modo === 'audio'
    ? ['ba[ext=m4a]/ba/bestaudio/b', 'bestaudio/best', 'b']
    : modo === 'video'
      ? ['bv*[height<=720]+ba/b[height<=720]/b', 'b[ext=mp4]/bv*+ba/b', 'bv*[height<=480]+ba/b[height<=480]/b', 'b']
      : ['bv*[height<=720]+ba/b[height<=720]/b', 'b[ext=mp4]/bv*+ba/b', 'bv*[height<=480]+ba/b[height<=480]/b', 'ba/b'];
  for (const formato of formatos) {
    try {
      const r = await viaYtDlpInfo(alvo, formato, modo === 'audio' ? LIMITE_AUDIO : LIMITE_VIDEO, TIMEOUT_VIDEO);
      if (!r) continue;
      const audio = ['mp3','m4a','opus','ogg','wav','aac','flac'].includes(r.ext);
      // Genérico também só entrega mídia validada/normalizada.
      // WebM pode ser áudio ou vídeo: o ffprobe decide na conversão.
      if (modo !== 'video' && (audio || modo === 'audio')) {
        const pronto = await normalizarAudioWhatsapp(r.buf, { timeoutMs: 90000 });
        if (pronto) return { ...pronto, tipo: 'audio' };
        if (modo === 'audio') continue;
      }
      if (modo !== 'audio') {
        const video = await normalizarVideoWhatsappInfo(r.buf, 90000);
        if (video) return { ...video, mimetype: 'video/mp4', ext: 'mp4', tipo: 'video' };
      }
      if (modo !== 'video' && !audio) {
        const pronto = await normalizarAudioWhatsapp(r.buf, { timeoutMs: 90000 });
        if (pronto) return { ...pronto, tipo: 'audio' };
      }
      console.log('⚠️ download genérico baixou mas não validou, tentando outro formato.');
    } catch (e) {}
  }
  return null;
}
module.exports = { baixarAudio, baixarAudioInfo, baixarVideo, baixarVideoInfo, baixarGenerico, infoMidia, buscarYoutube, fmtDuracao, urlValida };
