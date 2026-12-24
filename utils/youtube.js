// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// M4 BOT — download de áudio/vídeo ($play, $baixar, $instagram,
// $tiktok, $youtube...). Principal: yt-dlp. Plano B: ytdl-core.
//
// TEMPO (v2.18.49): o teto antigo era UM relógio só (45–60s) pra
// resolver o link + baixar + juntar. No celular com rede fraca o
// download estava ANDANDO e mesmo assim era morto no meio —
// "não tá indo por conta do tempo". Agora cada fase tem seu
// relógio: resolver o link tem prazo curto (fonte travada troca
// rápido), baixar só morre se ficar SEM baixar nada (stall) ou
// estourar o teto total generoso; se está baixando, termina.
// Falha devolve o MOTIVO (link/privado/grande/travou/lento/rede)
// pra mensagem final dizer a causa, nunca só "tempo esgotado".
const { execFile, spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { normalizarAudioWhatsapp, normalizarVideoWhatsappInfo } = require('./video');

const LIMITE_AUDIO = 25 * 1024 * 1024; // 25MB bruto (normaliza/comprime depois)
const LIMITE_VIDEO = 30 * 1024 * 1024; // 30MB
const UA = 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36';
// Relógios por fase (ms). Resolver: curto. Baixar parado: stall.
// Baixando: teto total generoso, mas longe de meia hora.
const RESOLUCAO_MS = 45000;
const STALL_MS = 30000;
const TETO_AUDIO_MS = 5 * 60000;
const TETO_VIDEO_MS = 8 * 60000;

function urlValida(url) {
  if (!url || typeof url !== 'string') return false;
  return /^(https?:\/\/)?(www\.|m\.|music\.)?(youtube\.com\/(watch\?[^#]*v=|shorts\/|live\/|embed\/|clip\/|v\/)|youtu\.be\/)[\w-]{4,}/i.test(url.trim());
}

// Instagram (v2.19.1): com o User-Agent mobile que o bot forçava,
// o Instagram devolve "empty media response" e pede login/cookies
// mesmo em reel público (medido aqui: com UA mobile falhou, sem
// ele — UA desktop padrão do yt-dlp — o mesmo reel baixou em
// segundos). Então link do Instagram roda SEM --user-agent.
function ehInstagram(url) {
  return /^https?:\/\/([^/]+\.)?instagram\.com\//i.test(String(url || '').trim());
}
// Link copiado do app vem com ?igsh=... e às vezes com o usuário
// na frente (/nasa/reel/<código>/). Canonicaliza pra
// /reel|p|tv/<código>/, que é o formato que o yt-dlp entende.
function normalizarUrlInstagram(url) {
  const m = String(url || '').trim()
    .match(/^https?:\/\/([^/]+\.)?instagram\.com\/(?:[^/?#]+\/)?(reel|reels|p|tv)\/([\w-]+)/i);
  if (!m) return String(url || '').trim();
  const tipo = m[2].toLowerCase() === 'reels' ? 'reel' : m[2].toLowerCase();
  return `https://www.instagram.com/${tipo}/${m[3]}/`;
}

// Motivo da falha em linguagem simples (a mensagem pro usuário
// mora em utils/downloadAviso.js; aqui só o código do motivo).
function classificarErro(texto) {
  const t = String(texto || '').toLowerCase();
  if (/larger than max-filesize|file is larger|too large|filesize/.test(t)) return 'grande';
  // Post só de foto/carrossel de fotos: não é link morto, é que
  // não tem vídeo pra baixar (foto o Instagram não entrega sem login).
  if (/no video in this post|no video formats|there is no video/.test(t)) return 'foto';
  // Host com IP de datacenter: YouTube pede "prove que não é robô".
  // Não é link privado — outra fonte/cliente pode passar, então
  // motivo próprio e a cascata NÃO para nele.
  if (/sign in to confirm|not a bot|confirm you.?re not|http error 403|403: forbidden/.test(t)) return 'botcheck';
  if (/private|login required|sign in|logged-in|empty media response|cookies|age.?restrict|members.only|not available in your country|geo/.test(t)) return 'privado';
  if (/unavailable|not found|404|removed|deleted|unsupported url|invalid url|does not exist/.test(t)) return 'link';
  if (/timed out|timeout|connection reset|network|temporary failure|econnreset|etimedout|unable to download|http error 5\d\d|429|rate.?limit/.test(t)) return 'rede';
  return 'fonte';
}
const PRIORIDADE = { link: 5, privado: 5, foto: 5, grande: 4, formato: 3, botcheck: 2, lento: 2, travou: 2, rede: 1, fonte: 0 };
function piorMotivo(a, b) {
  if (!a) return b || 'fonte';
  if (!b) return a;
  return (PRIORIDADE[b] || 0) > (PRIORIDADE[a] || 0) ? b : a;
}
function avisarErro(opcoes, motivo) {
  try { if (opcoes && typeof opcoes.aoErro === 'function') opcoes.aoErro(motivo || 'fonte'); } catch (e) {}
}
function avisarProgresso(opcoes, dados) {
  try { if (opcoes && typeof opcoes.aoProgredir === 'function') opcoes.aoProgredir(dados); } catch (e) {}
}

const EXT_MIDIA = ['mp4','webm','mkv','mov','m4a','mp3','opus','ogg','wav','aac','flac'];
function maiorArquivoMidia(dir) {
  const arquivos = fs.readdirSync(dir)
    .filter(a => !a.endsWith('.part') && !a.endsWith('.ytdl'))
    .map(a => ({ nome: a, caminho: path.join(dir, a) }))
    .filter(a => { try { return fs.statSync(a.caminho).isFile(); } catch (e) { return false; } });
  if (!arquivos.length) return null;
  const midias = arquivos.filter(a => EXT_MIDIA.includes((a.nome.split('.').pop() || '').toLowerCase()));
  const lista = (midias.length ? midias : arquivos)
    .map(a => ({ ...a, tamanho: fs.statSync(a.caminho).size }))
    .sort((a, b) => b.tamanho - a.tamanho);
  return lista[0] || null;
}
function bytesNaPasta(dir) {
  let total = 0;
  try {
    for (const a of fs.readdirSync(dir)) {
      try { const st = fs.statSync(path.join(dir, a)); if (st.isFile()) total += st.size; } catch (e) {}
    }
  } catch (e) {}
  return total;
}

// Roda o yt-dlp vigiando as fases. Devolve {buf, ext} ou {erro}.
// - resolvendo (sem baixar nada ainda): prazo RESOLUCAO_MS.
// - baixando: morre só se ficar STALL_MS sem crescer 1 byte.
// - juntando (ffmpeg mesclando): prazo próprio de 2min.
// - teto total: tetoMs, mesmo baixando (arquivo gigante/rede
//   fraca demais) — motivo 'lento', com aviso de andamento antes.
async function rodarYtDlp(url, formato, limite, extras, opcoes = {}) {
  // Host sem yt-dlp: baixa uma vez pra database/bin (Termux usa
  // o do sistema e não baixa nada). Sem isso $play só tinha o
  // plano B fraco na host.
  try { await require('./binarios').garantirBinario('yt-dlp'); } catch (e) {}
  const tetoMs = opcoes.tetoMs || TETO_VIDEO_MS;
  return new Promise((resolve) => {
    let dir = null;
    try { dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4dl-')); }
    catch (e) { return resolve({ erro: 'fonte' }); }
    const limpar = () => { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} };
    const saida = path.join(dir, 'midia.%(ext)s');
    const ffmpegLocal = path.join(__dirname, '..', 'database', 'bin', 'ffmpeg');
    const args = ['--no-playlist', '--no-warnings', '--newline',
      ...(fs.existsSync(ffmpegLocal) ? ['--ffmpeg-location', ffmpegLocal] : []),
      '--force-ipv4', '--socket-timeout', '15', '--retries', '3', '--fragment-retries', '3',
      '--concurrent-fragments', '4', '--continue',
      '--max-filesize', String(limite),
      '--merge-output-format', 'mp4',
      // opcoes.userAgent === null: sem --user-agent (Instagram,
      // ver ehInstagram). Nos outros sites o UA mobile continua.
      ...(opcoes.userAgent === null ? [] : ['--user-agent', opcoes.userAgent || UA]),
      ...(extras || []), '-f', formato, '-o', saida, '--', url];
    let proc;
    try { proc = spawn('yt-dlp', args, { stdio: ['ignore', 'pipe', 'pipe'] }); }
    catch (e) { limpar(); return resolve({ erro: 'fonte' }); }

    const inicio = Date.now();
    let fase = 'resolvendo';
    let ultimoMovimento = inicio;
    let ultimoBytes = 0;
    let ultimoPct = -1;
    let stderr = '';
    let resto = '';
    let encerrado = false;
    const terminar = (resultado) => {
      if (encerrado) return;
      encerrado = true;
      clearInterval(vigia);
      limpar();
      resolve(resultado);
    };
    const matar = (motivo) => {
      try { proc.kill('SIGKILL'); } catch (e) {}
      console.log(`⚠️ download: ${motivo} na fase ${fase} (${Math.round((Date.now() - inicio) / 1000)}s, ${ultimoBytes} bytes).`);
      terminar({ erro: motivo });
    };
    const vigia = setInterval(() => {
      const agora = Date.now();
      const bytes = bytesNaPasta(dir);
      if (bytes > ultimoBytes) {
        ultimoBytes = bytes;
        ultimoMovimento = agora;
        if (fase === 'resolvendo') fase = 'baixando';
      }
      avisarProgresso(opcoes, { fase, pct: ultimoPct >= 0 ? ultimoPct : null, bytes: ultimoBytes, segundos: (agora - inicio) / 1000 });
      if (agora - inicio > tetoMs) return matar('lento');
      if (fase === 'resolvendo' && agora - inicio > (opcoes.resolucaoMs || RESOLUCAO_MS)) return matar('travou');
      if (fase === 'baixando' && agora - ultimoMovimento > (opcoes.stallMs || STALL_MS)) return matar('travou');
      if (fase === 'juntando' && agora - ultimoMovimento > 120000) return matar('travou');
    }, 1000);
    if (vigia.unref) vigia.unref();

    const lerLinhas = (chunk) => {
      resto += chunk.toString('utf-8');
      const linhas = resto.split('\n');
      resto = linhas.pop();
      for (const linha of linhas) {
        const pct = linha.match(/\[download\]\s+([\d.]+)%/);
        if (pct) {
          fase = 'baixando';
          const p = parseFloat(pct[1]);
          if (p > ultimoPct) { ultimoPct = p; ultimoMovimento = Date.now(); }
        } else if (/\[download\] Destination|\[download\] 100%/.test(linha)) {
          if (fase === 'resolvendo') fase = 'baixando';
          ultimoMovimento = Date.now();
        } else if (/\[Merger\]|\[ExtractAudio\]|\[VideoConvertor\]|Merging formats/.test(linha)) {
          fase = 'juntando';
          ultimoMovimento = Date.now();
        }
      }
    };
    proc.stdout.on('data', lerLinhas);
    proc.stderr.on('data', (c) => { stderr = (stderr + c.toString('utf-8')).slice(-8000); lerLinhas(c); });
    proc.on('error', (err) => {
      // yt-dlp não instalado (ENOENT): plano B de quem chamou.
      console.log('⚠️ yt-dlp não rodou:', err.message);
      terminar({ erro: 'fonte' });
    });
    proc.on('close', (codigo) => {
      if (encerrado) return;
      try {
        // Arquivo baixado manda mais que o código de saída:
        // carrossel do Instagram mistura foto (erro "no video
        // formats") com vídeo baixado, e o yt-dlp sai != 0 mesmo
        // tendo entregue o vídeo. Descartar isso era perder o
        // download pronto. Quem valida é o ffprobe depois.
        const achado = maiorArquivoMidia(dir);
        if (codigo !== 0 && (!achado || !achado.tamanho)) {
          const linha = stderr.split('\n').map(l => l.trim()).filter(Boolean)
            .find(l => /ERROR/i.test(l));
          if (linha) console.log('⚠️ yt-dlp:', linha.slice(0, 200));
          return terminar({ erro: classificarErro(stderr) });
        }
        if (!achado || !achado.tamanho) return terminar({ erro: 'fonte' });
        if (achado.tamanho > limite) return terminar({ erro: 'grande' });
        const buf = fs.readFileSync(achado.caminho);
        const ext = (achado.nome.split('.').pop() || '').toLowerCase();
        terminar(buf.length ? { buf, ext } : { erro: 'fonte' });
      } catch (e) { terminar({ erro: 'fonte' }); }
    });
  });
}

// Coleta stream com stall detection: dado chegando, deixa terminar
// (teto total generoso); parado STALL_MS, desiste e troca de fonte.
function coletar(stream, limite, opcoes = {}) {
  return new Promise((resolve) => {
    const chunks = [];
    let tamanho = 0;
    let acabou = false;
    const inicio = Date.now();
    let ultimoDado = inicio;
    const terminar = (r) => { if (!acabou) { acabou = true; clearInterval(vigia); resolve(r); } };
    const vigia = setInterval(() => {
      const agora = Date.now();
      avisarProgresso(opcoes, { fase: 'baixando', pct: null, bytes: tamanho, segundos: (agora - inicio) / 1000 });
      if (agora - inicio > (opcoes.tetoMs || TETO_VIDEO_MS)) {
        try { stream.destroy(); } catch (e) {}
        terminar({ erro: 'lento' });
      } else if (agora - ultimoDado > (opcoes.stallMs || STALL_MS)) {
        try { stream.destroy(); } catch (e) {}
        terminar({ erro: 'travou' });
      }
    }, 1000);
    if (vigia.unref) vigia.unref();
    stream.on('data', (c) => {
      chunks.push(c);
      tamanho += c.length;
      ultimoDado = Date.now();
      if (tamanho > limite) { try { stream.destroy(); } catch (e) {} terminar({ erro: 'grande' }); }
    });
    stream.on('end', () => {
      const buf = Buffer.concat(chunks);
      terminar(buf.length ? { buf } : { erro: 'fonte' });
    });
    stream.on('error', () => terminar({ erro: 'rede' }));
  });
}

// Junta vídeo e áudio separados num mp4 só, com ffmpeg (sem recodificar).
async function juntarComFfmpeg(bufVideo, bufAudio, limite) {
  try { await require('./binarios').garantirBinario('ffmpeg'); } catch (e) {}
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
        { timeout: 120000, maxBuffer: 4 * 1024 * 1024 }, (err) => {
          try {
            if (err) { limpar(); return resolve({ erro: 'formato' }); }
            const st = fs.statSync(arqS);
            if (!st.size || st.size > limite) { limpar(); return resolve({ erro: st.size ? 'grande' : 'formato' }); }
            const buf = fs.readFileSync(arqS);
            limpar();
            resolve(buf.length ? { buf } : { erro: 'formato' });
          } catch (e) { limpar(); resolve({ erro: 'formato' }); }
        });
    } catch (e) { limpar(); resolve({ erro: 'formato' }); }
  });
}

// Plano B: @distube/ytdl-core. Resolver (getInfo) com prazo curto;
// baixar com stall detection, igual ao yt-dlp.
async function viaYtdlCore(url, tipo, limite, opcoes = {}) {
  try {
    const { Ytdl, Quality } = require('@distube/ytdl-core');
    const yt = new Ytdl();
    let info;
    try {
      info = await Promise.race([
        yt.getInfo(url),
        new Promise((_, rej) => setTimeout(() => rej(new Error('timeout getInfo')), 25000)),
      ]);
    } catch (e) { return { erro: classificarErro(e && e.message) === 'fonte' ? 'travou' : classificarErro(e && e.message) }; }
    if (tipo === 'audio') {
      const stream = yt.download(info, { quality: Quality.HighestAudio, filter: { hasAudio: true, hasVideo: false } });
      return await coletar(stream, limite, opcoes);
    }
    const formatos = info.formats || [];
    const progressivo = formatos.some((f) => f.hasAudio && f.hasVideo && f.container === 'mp4' && !f.isOtf && !f.isHLS);
    if (progressivo) {
      const stream = yt.download(info, {
        quality: Quality.Highest,
        filter: [
          (f) => f.hasAudio && f.hasVideo && f.container === 'mp4' && Math.max(f.width || 0, f.height || 0) <= 1280,
          (f) => f.hasAudio && f.hasVideo && f.container === 'mp4',
        ],
      });
      return await coletar(stream, limite, opcoes);
    }
    const videos = formatos.filter((f) => f.hasVideo && !f.hasAudio && f.container === 'mp4' && !f.isOtf && !f.isHLS);
    const audios = formatos.filter((f) => f.hasAudio && !f.hasVideo && !f.isOtf && !f.isHLS);
    if (!videos.length || !audios.length) return { erro: 'formato' };
    videos.sort((a, b) => (a.height || 0) - (b.height || 0));
    const ate1280 = videos.filter((f) => Math.max(f.width || 0, f.height || 0) <= 1280);
    const candidatos = ate1280.length ? ate1280 : videos;
    const h264 = candidatos.filter((f) => String(f.videoCodec || '').startsWith('avc1'));
    const fmtVideo = h264.length ? h264[h264.length - 1] : candidatos[candidatos.length - 1];
    audios.sort((a, b) => (b.audioBitrate || 0) - (a.audioBitrate || 0));
    const fmtAudio = audios.find((f) => f.container === 'mp4') || audios[0];
    const rVideo = await coletar(yt.download(info, { format: fmtVideo }), limite, opcoes);
    if (!rVideo.buf) return rVideo;
    const rAudio = await coletar(yt.download(info, { format: fmtAudio }), LIMITE_AUDIO, opcoes);
    if (!rAudio.buf) return rAudio;
    return await juntarComFfmpeg(rVideo.buf, rAudio.buf, limite);
  } catch (e) { return { erro: 'fonte' }; }
}

// Cache de música já baixada (database/cache-musicas/<id>.m4a).
const CACHE_DIR = path.join(__dirname, '..', 'database', 'cache-musicas');
const CACHE_MAX = 30;
function idDoVideo(url) {
  const m = String(url || '').match(/(?:v=|youtu\.be\/|shorts\/|live\/|embed\/|clip\/|v\/)([\w-]{6,})/i);
  return m ? m[1] : null;
}
function lerCache(url) {
  const id = idDoVideo(url);
  if (!id) return null;
  try {
    const buf = fs.readFileSync(path.join(CACHE_DIR, id + '.m4a'));
    const meta = JSON.parse(fs.readFileSync(path.join(CACHE_DIR, id + '.json'), 'utf-8'));
    if (!buf.length || !(meta.segundos >= 1)) return null;
    fs.utimesSync(path.join(CACHE_DIR, id + '.m4a'), new Date(), new Date());
    return { buf, segundos: meta.segundos, mimetype: 'audio/mp4', ext: 'm4a', cache: true };
  } catch (e) { return null; }
}
function gravarCache(url, pronto) {
  const id = idDoVideo(url);
  if (!id || !pronto || pronto.ext !== 'm4a') return;
  try {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(path.join(CACHE_DIR, id + '.m4a'), pronto.buf);
    fs.writeFileSync(path.join(CACHE_DIR, id + '.json'),
      JSON.stringify({ segundos: pronto.segundos, em: Date.now() }));
    const arquivos = fs.readdirSync(CACHE_DIR).filter(a => a.endsWith('.m4a'))
      .map(a => ({ a, t: fs.statSync(path.join(CACHE_DIR, a)).mtimeMs }))
      .sort((x, y) => x.t - y.t);
    while (arquivos.length > CACHE_MAX) {
      const velho = arquivos.shift().a.replace(/\.m4a$/, '');
      fs.rmSync(path.join(CACHE_DIR, velho + '.m4a'), { force: true });
      fs.rmSync(path.join(CACHE_DIR, velho + '.json'), { force: true });
    }
  } catch (e) {}
}

// Cascata de fontes: link morto/privado para na hora (outra fonte
// não ressuscita link); travou/rede troca de fonte; baixando,
// nenhuma fonte é morta por relógio curto.
async function cascata(tentativas, opcoes, validar) {
  let motivo = null;
  for (const tentar of tentativas) {
    let r;
    try { r = await tentar(); } catch (e) { r = { erro: 'fonte' }; }
    if (r && r.buf) {
      let pronto = null;
      try { pronto = await validar(r); } catch (e) {}
      if (pronto) return pronto;
      motivo = piorMotivo(motivo, 'formato');
      console.log('⚠️ download baixou mas não validou (truncado/formato/duração), tentando outra fonte.');
      continue;
    }
    motivo = piorMotivo(motivo, (r && r.erro) || 'fonte');
    if (motivo === 'link' || motivo === 'privado' || motivo === 'foto') break;
  }
  avisarErro(opcoes, motivo);
  return null;
}

// Áudio só sai normalizado e provado (M4A/AAC, duração real).
async function baixarAudioInfo(url, opcoes = {}) {
  if (!urlValida(url)) { avisarErro(opcoes, 'link'); return null; }
  const doCache = lerCache(url);
  if (doCache) return doCache;
  const leve = 'bestaudio[ext=m4a][abr>=96][abr<=160]/bestaudio[ext=m4a]/bestaudio[abr>=96]/bestaudio';
  const relogios = { ...opcoes, tetoMs: TETO_AUDIO_MS };
  // Host com IP de datacenter toma botcheck num cliente e às
  // vezes passa em outro (tv/web_safari/mweb têm outra cara).
  // Tentativa de cliente tem resolução curta: botcheck falha
  // rápido, não precisa esperar 45s por cliente.
  const relogioCliente = { ...relogios, resolucaoMs: 25000 };
  return cascata([
    () => rodarYtDlp(url, leve, LIMITE_AUDIO, null, relogios),
    () => rodarYtDlp(url, leve, LIMITE_AUDIO,
      ['--extractor-args', 'youtube:player_client=android,web'], relogioCliente),
    () => rodarYtDlp(url, leve, LIMITE_AUDIO,
      ['--extractor-args', 'youtube:player_client=tv,web_safari'], relogioCliente),
    () => viaYtdlCore(url, 'audio', LIMITE_AUDIO, relogios),
    () => rodarYtDlp(url, leve, LIMITE_AUDIO,
      ['--extractor-args', 'youtube:player_client=ios,mweb'], relogioCliente),
  ], opcoes, async (r) => {
    const pronto = await normalizarAudioWhatsapp(r.buf, { timeoutMs: 60000 });
    if (pronto) gravarCache(url, pronto);
    return pronto;
  });
}
async function baixarAudio(url, opcoes) {
  const r = await baixarAudioInfo(url, opcoes);
  return r ? r.buf : null;
}

// Vídeo idem: H.264/yuv420p + AAC + faststart + duração provados,
// maior lado <=1280 (vertical inteiro, sem esmagar — v2.18.48).
async function baixarVideoInfo(url, opcoes = {}) {
  if (!urlValida(url)) { avisarErro(opcoes, 'link'); return null; }
  const bom = 'bv*[vcodec^=avc1][width<=1280][height<=1280]+ba[ext=m4a]/bv*[width<=1280][height<=1280]+ba/b[width<=1280][height<=1280]/b';
  const relogios = { ...opcoes, tetoMs: TETO_VIDEO_MS };
  return cascata([
    () => rodarYtDlp(url, bom, LIMITE_VIDEO, null, relogios),
    () => viaYtdlCore(url, 'video', LIMITE_VIDEO, relogios),
    // Menor formato por último: arquivo grande/rede fraca ainda sai.
    () => rodarYtDlp(url, 'bv*[height<=720]+ba/b[height<=720]/b', LIMITE_VIDEO, null, relogios),
  ], opcoes, async (r) => {
    const pronto = await normalizarVideoWhatsappInfo(r.buf, 180000);
    return pronto ? { ...pronto, mimetype: 'video/mp4', ext: 'mp4', tipo: 'video' } : null;
  });
}
async function baixarVideo(url, opcoes) {
  const r = await baixarVideoInfo(url, opcoes);
  return r ? r.buf : null;
}

// Dados do link (título, duração, autor, capa) sem baixar a mídia.
// Roda em paralelo ao download; falhou/demorou, legenda simples.
async function infoMidia(url) {
  try { await require('./binarios').garantirBinario('yt-dlp'); } catch (e) {}
  return new Promise((resolve) => {
    if (!url || !/^https?:\/\//i.test(String(url).trim())) return resolve(null);
    const alvo = ehInstagram(url) ? normalizarUrlInstagram(url) : String(url).trim();
    try {
      execFile('yt-dlp', ['--no-playlist', '--no-warnings', '--force-ipv4', '--socket-timeout', '8',
        '--skip-download', '-J',
        ...(ehInstagram(url) ? [] : ['--user-agent', UA]), '--', alvo],
        { timeout: 20000, maxBuffer: 8 * 1024 * 1024 }, (err, stdout) => {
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
// Busca no YouTube pelo próprio yt-dlp (reserva do yt-search).
async function buscarYoutube(consulta, limite) {
  try { await require('./binarios').garantirBinario('yt-dlp'); } catch (e) {}
  return new Promise((resolve) => {
    const q = String(consulta || '').trim();
    if (!q) return resolve([]);
    try {
      execFile('yt-dlp', ['--no-warnings', '--force-ipv4', '--socket-timeout', '15', '--flat-playlist',
        '-J', '--user-agent', UA, '--', 'ytsearch' + (limite || 5) + ':' + q],
        { timeout: 45000, maxBuffer: 8 * 1024 * 1024 }, (err, stdout) => {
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

// Download genérico via yt-dlp (Instagram, TikTok, Facebook, Kwai,
// X, SoundCloud...). modo: 'audio' | 'video' | '' (o que tiver).
async function baixarGenerico(url, opcoes = {}) {
  if (!url || !/^https?:\/\//i.test(String(url).trim())) { avisarErro(opcoes, 'link'); return null; }
  const instagram = ehInstagram(url);
  const alvo = instagram ? normalizarUrlInstagram(url) : String(url).trim();
  const modo = opcoes.modo || '';
  const bomVideo = 'bv*[vcodec^=avc1][width<=1280][height<=1280]+ba[ext=m4a]/bv*[width<=1280][height<=1280]+ba/b[width<=1280][height<=1280]/b';
  const formatos = modo === 'audio'
    ? ['ba[ext=m4a]/ba/bestaudio/b', 'bestaudio/best']
    : [bomVideo, 'b[ext=mp4]/bv*+ba/b'];
  const limite = modo === 'audio' ? LIMITE_AUDIO : LIMITE_VIDEO;
  // Instagram: sem UA mobile (ele dispara a parede de login) e
  // --ignore-errors pra carrossel foto+vídeo entregar o vídeo.
  const relogios = {
    ...opcoes,
    tetoMs: opcoes.tetoMs || (modo === 'audio' ? TETO_AUDIO_MS : TETO_VIDEO_MS),
    ...(instagram ? { userAgent: null } : {}),
  };
  const extras = instagram ? ['--ignore-errors'] : null;
  return cascata(
    formatos.map((formato) => () => rodarYtDlp(alvo, formato, limite, extras, relogios)),
    opcoes,
    async (r) => {
      const audio = ['mp3','m4a','opus','ogg','wav','aac','flac'].includes(r.ext);
      if (modo !== 'video' && (audio || modo === 'audio')) {
        const pronto = await normalizarAudioWhatsapp(r.buf, { timeoutMs: 60000 });
        if (pronto) return { ...pronto, tipo: 'audio' };
        if (modo === 'audio') return null;
      }
      if (modo !== 'audio') {
        const video = await normalizarVideoWhatsappInfo(r.buf, 180000);
        if (video) return { ...video, mimetype: 'video/mp4', ext: 'mp4', tipo: 'video' };
      }
      if (modo !== 'video' && !audio) {
        const pronto = await normalizarAudioWhatsapp(r.buf, { timeoutMs: 60000 });
        if (pronto) return { ...pronto, tipo: 'audio' };
      }
      return null;
    });
}
// ── Reserva SoundCloud (v2.19.10) ─────────────────────────────
// Na host (IP de datacenter) o YouTube barra com botcheck em
// todos os clientes às vezes. Piped/Invidious testados ao vivo
// em 2026-12-24 estavam mortos/desativados e o Cobalt oficial
// exige Turnstile; SoundCloud via yt-dlp (scsearch) respondeu e
// entregou áudio completo validado. Então: YouTube primeiro
// (Termux não muda), SoundCloud só quando o YouTube falha.
async function buscarSoundCloud(consulta, limite) {
  try { await require('./binarios').garantirBinario('yt-dlp'); } catch (e) {}
  return new Promise((resolve) => {
    const q = String(consulta || '').trim();
    if (!q) return resolve([]);
    try {
      execFile('yt-dlp', ['--no-warnings', '--force-ipv4', '--socket-timeout', '15', '--flat-playlist',
        '-J', '--', 'scsearch' + (limite || 5) + ':' + q],
        { timeout: 45000, maxBuffer: 8 * 1024 * 1024 }, (err, stdout) => {
          try {
            if (err || !stdout) return resolve([]);
            const d = JSON.parse(stdout);
            const entradas = (d.entries || []).filter(e => e && (e.webpage_url || e.url));
            resolve(entradas.map(e => ({
              title: e.title || 'Música',
              url: e.webpage_url || e.url,
              duration: Number(e.duration) || 0,
              timestamp: e.duration ? fmtDuracao(e.duration) : '',
              views: e.view_count || 0,
              author: { name: e.uploader || '' },
              thumbnail: (e.thumbnails && e.thumbnails.length)
                ? e.thumbnails[e.thumbnails.length - 1].url : '',
              fonte: 'SoundCloud',
            })));
          } catch (ex) { resolve([]); }
        });
    } catch (e) { resolve([]); }
  });
}
const semAcento = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// Baixa a mesma música do SoundCloud: pontua título parecido e
// duração de música (30s–15min), tenta até 3, valida igual.
async function baixarAudioSoundCloud(consulta, opcoes = {}) {
  const achados = await buscarSoundCloud(consulta, 5);
  const termos = semAcento(consulta).split(/[^a-z0-9]+/).filter(t => t.length > 2);
  const candidatos = achados
    .filter(c => !c.duration || (c.duration >= 30 && c.duration <= 900))
    .map(c => ({
      ...c,
      pontos: termos.filter(t => semAcento(c.title).includes(t)).length,
    }))
    .sort((a, b) => b.pontos - a.pontos)
    .slice(0, 3);
  for (const c of candidatos) {
    const audio = await baixarGenerico(c.url, { ...opcoes, modo: 'audio' }).catch(() => null);
    if (audio && audio.buf && audio.segundos >= 30) {
      return { audio, faixa: c };
    }
    console.log('⚠️ $play: SoundCloud sem áudio válido, tentando o próximo.');
  }
  return null;
}
// Título de link do YouTube sem baixar: oEmbed oficial responde
// mesmo quando o download toma botcheck (testado ao vivo). É o
// que permite procurar a mesma música no SoundCloud.
async function tituloOembed(url) {
  try {
    const https = require('https');
    const alvo = 'https://www.youtube.com/oembed?url=' + encodeURIComponent(url) + '&format=json';
    const dados = await new Promise((resolve) => {
      const req = https.get(alvo, { timeout: 12000, family: 4 }, (res) => {
        let corpo = '';
        res.on('data', (c) => { corpo += c; if (corpo.length > 65536) req.destroy(); });
        res.on('end', () => resolve(res.statusCode === 200 ? corpo : null));
      });
      req.on('timeout', () => { req.destroy(); resolve(null); });
      req.on('error', () => resolve(null));
    });
    if (!dados) return null;
    const d = JSON.parse(dados);
    return d && d.title ? { titulo: d.title, autor: d.author_name || '', thumbnail: d.thumbnail_url || '' } : null;
  } catch (e) { return null; }
}
module.exports = { baixarAudio, baixarAudioInfo, baixarVideo, baixarVideoInfo, baixarGenerico, infoMidia, buscarYoutube, buscarSoundCloud, baixarAudioSoundCloud, tituloOembed, fmtDuracao, urlValida, classificarErro, ehInstagram, normalizarUrlInstagram };
