// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Binários do motor de mídia (yt-dlp, ffmpeg, ffprobe).
//
// CAUSA NA HOST (v2.19.9): o bot nasceu no Termux, onde ffmpeg e
// yt-dlp vêm do `pkg install`. Host Pterodactyl (VexHost etc.) é
// só Node: sem ffmpeg/ffprobe, TODO download baixava e era
// descartado na validação; sem yt-dlp, $play caía pro plano B
// fraco. Aqui: se o sistema já tem (Termux), usa ele e não baixa
// nada. Se falta e é Linux de host (x64/arm64), baixa UMA vez pra
// database/bin/ (persiste entre restarts, fora do zip/GitHub) e
// põe no PATH do processo — todos os spawn('ffmpeg') existentes
// passam a achar. Falha de download não trava o bot: loga a
// causa e a validação em JS (utils/video.js) segura o básico.
const fs = require('fs');
const path = require('path');
const https = require('https');
const { execFile } = require('child_process');

const DIR_BIN = path.join(__dirname, '..', 'database', 'bin');
const ehTermux = !!process.env.TERMUX_VERSION || /com\.termux/.test(process.env.PREFIX || '');
const podeBaixar = process.platform === 'linux' && !ehTermux
  && ['x64', 'arm64'].includes(process.arch)
  && process.env.M4_SEM_DOWNLOAD_BINARIOS !== '1';

const FONTES = {
  'yt-dlp': () => 'https://github.com/yt-dlp/yt-dlp/releases/latest/download/'
    + (process.arch === 'arm64' ? 'yt-dlp_linux_aarch64' : 'yt-dlp_linux'),
  // ffmpeg-static (29MB gz, só o ffmpeg; ffprobe é substituído
  // pela validação em JS) primeiro — BtbN/johnvansickle de
  // reserva trazem ffprobe junto, mas pesam bem mais no disco.
  ffmpegEstatico: () => 'https://github.com/eugeneware/ffmpeg-static/releases/download/b6.1.1/ffmpeg-linux-'
    + (process.arch === 'arm64' ? 'arm64' : 'x64') + '.gz',
  ffmpeg: () => [
    'https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-'
      + (process.arch === 'arm64' ? 'linuxarm64' : 'linux64') + '-gpl.tar.xz',
    'https://johnvansickle.com/ffmpeg/releases/ffmpeg-release-'
      + (process.arch === 'arm64' ? 'arm64' : 'amd64') + '-static.tar.xz',
  ],
};
const ARGS_VERSAO = { ffmpeg: ['-version'], ffprobe: ['-version'], 'yt-dlp': ['--version'] };

let preparacao = null;
const estado = { ffmpeg: null, ffprobe: null, 'yt-dlp': null, origem: {} };

function rodar(cmd, args, timeoutMs) {
  return new Promise((resolve) => {
    try {
      execFile(cmd, args, { timeout: timeoutMs || 10000 }, (e, stdout, stderr) => {
        const saida = String(stdout || '') + String(stderr || '');
        resolve(!e || /version/i.test(saida) || /^\d{4}\.\d{2}/.test(saida.trim()) ? saida.trim().split('\n')[0] : null);
      });
    } catch (e) { resolve(null); }
  });
}
async function versaoDe(nome) {
  const local = path.join(DIR_BIN, nome);
  if (fs.existsSync(local)) {
    const v = await rodar(local, ARGS_VERSAO[nome]);
    if (v) { estado.origem[nome] = 'local (database/bin)'; return v; }
  }
  const v = await rodar(nome, ARGS_VERSAO[nome]);
  if (v) estado.origem[nome] = ehTermux ? 'Termux' : 'sistema da host';
  return v;
}
function porNoPath() {
  const sep = path.delimiter;
  const partes = String(process.env.PATH || '').split(sep);
  if (!partes.includes(DIR_BIN)) process.env.PATH = DIR_BIN + sep + process.env.PATH;
}

// Download com redirect, teto de tamanho e stall (30s sem dado =
// desiste). Só URLs fixas acima — nada de URL vinda de comando.
function baixarArquivo(url, destino, tetoBytes) {
  return new Promise((resolve, reject) => {
    const pedir = (u, saltos) => {
      const req = https.get(u, { headers: { 'User-Agent': 'M4-BOT' } }, (res) => {
        req.setTimeout(0); // já respondeu: quem vigia é o stall de dado
        if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location && saltos < 6) {
          res.resume();
          return pedir(new URL(res.headers.location, u).toString(), saltos + 1);
        }
        if (res.statusCode !== 200) { res.resume(); return reject(new Error('HTTP ' + res.statusCode)); }
        const tmp = destino + '.parte';
        const ws = fs.createWriteStream(tmp);
        let total = 0;
        let ultimoDado = Date.now();
        const vigia = setInterval(() => {
          if (Date.now() - ultimoDado > 60000) { clearInterval(vigia); req.destroy(new Error('download travou (60s sem dado)')); }
        }, 5000);
        if (vigia.unref) vigia.unref();
        res.on('data', (c) => {
          ultimoDado = Date.now();
          total += c.length;
          if (total > tetoBytes) req.destroy(new Error('arquivo maior que o esperado'));
        });
        res.pipe(ws);
        ws.on('finish', () => {
          clearInterval(vigia);
          try { fs.renameSync(tmp, destino); resolve(total); }
          catch (e) { reject(e); }
        });
        const falhar = (e) => { clearInterval(vigia); try { fs.rmSync(tmp, { force: true }); } catch (x) {} reject(e); };
        ws.on('error', falhar);
        res.on('error', falhar);
      });
      req.on('error', reject);
      req.setTimeout(30000, () => req.destroy(new Error('sem resposta em 30s')));
    };
    pedir(url, 0);
  });
}

async function baixarYtDlp() {
  const destino = path.join(DIR_BIN, 'yt-dlp');
  console.log('⬇️ yt-dlp não está na host: baixando uma vez pra database/bin (fica salvo)...');
  await baixarArquivo(FONTES['yt-dlp'](), destino, 80 * 1024 * 1024).catch(() => baixarArquivo(FONTES['yt-dlp'](), destino, 80 * 1024 * 1024));
  fs.chmodSync(destino, 0o755);
  const v = await rodar(destino, ['--version'], 20000);
  if (!v) throw new Error('baixou mas não executou (arquitetura/libc da host?)');
  console.log('✅ yt-dlp local pronto: ' + v);
  return v;
}
async function baixarFfmpeg() {
  const tar = path.join(DIR_BIN, 'ffmpeg-static.tar.xz');
  console.log('⬇️ ffmpeg não está na host: baixando uma vez pra database/bin (fica salvo)...');
  try {
    const gz = path.join(DIR_BIN, 'ffmpeg.gz');
    await baixarArquivo(FONTES.ffmpegEstatico(), gz, 60 * 1024 * 1024);
    await new Promise((resolve, reject) => {
      const zlib = require('zlib');
      const entrada = fs.createReadStream(gz);
      const saida = fs.createWriteStream(path.join(DIR_BIN, 'ffmpeg'));
      entrada.pipe(zlib.createGunzip()).pipe(saida);
      saida.on('finish', resolve);
      saida.on('error', reject);
      entrada.on('error', reject);
    });
    try { fs.rmSync(gz, { force: true }); } catch (e) {}
    fs.chmodSync(path.join(DIR_BIN, 'ffmpeg'), 0o755);
    const v = await rodar(path.join(DIR_BIN, 'ffmpeg'), ['-version'], 20000);
    if (v) { console.log('✅ ffmpeg local pronto: ' + v.slice(0, 60)); return v; }
    throw new Error('ffmpeg-static baixou mas não executou');
  } catch (e) {
    console.log('⚠️ ffmpeg-static falhou (' + e.message + '), tentando pacote completo...');
  }
  let ultimoErro = null;
  let baixou = false;
  for (const url of FONTES.ffmpeg()) {
    try { await baixarArquivo(url, tar, 120 * 1024 * 1024); baixou = true; break; }
    catch (e) { ultimoErro = e; console.log('⚠️ Fonte de ffmpeg falhou (' + e.message + '), tentando a reserva...'); }
  }
  if (!baixou) throw ultimoErro || new Error('nenhuma fonte de ffmpeg respondeu');
  // Extrai SÓ ffmpeg+ffprobe (pacote inteiro estoura disco de
  // host pequena). BtbN: <pasta>/bin/ffmpeg; johnvansickle:
  // <pasta>/ffmpeg. Tenta os dois formatos.
  const extrair = (args) => new Promise((resolve, reject) => {
    execFile('tar', args, { timeout: 180000 }, (e) => (e ? reject(e) : resolve()));
  });
  try {
    await extrair(['-xJf', tar, '-C', DIR_BIN, '--strip-components=2', '--wildcards', '*/bin/ffmpeg', '*/bin/ffprobe']);
  } catch (e1) {
    try {
      await extrair(['-xJf', tar, '-C', DIR_BIN, '--strip-components=1', '--wildcards', '*/ffmpeg', '*/ffprobe']);
    } catch (e2) { throw new Error('extrair ffmpeg falhou: ' + e2.message); }
  }
  try { fs.rmSync(tar, { force: true }); } catch (e) {}
  // BtbN põe em bin/; johnvansickle na raiz. Normaliza e limpa
  // o resto do pacote (doc/man/include/lib não servem pro bot).
  for (const nome of ['ffmpeg', 'ffprobe']) {
    const emBin = path.join(DIR_BIN, 'bin', nome);
    const destino = path.join(DIR_BIN, nome);
    if (!fs.existsSync(destino) && fs.existsSync(emBin)) fs.renameSync(emBin, destino);
    if (fs.existsSync(destino)) fs.chmodSync(destino, 0o755);
  }
  for (const resto of ['bin', 'doc', 'man', 'include', 'lib', 'share', 'presets', 'model']) {
    try { fs.rmSync(path.join(DIR_BIN, resto), { recursive: true, force: true }); } catch (e) {}
  }
  const v = await rodar(path.join(DIR_BIN, 'ffmpeg'), ['-version'], 20000);
  if (!v) throw new Error('baixou mas o ffmpeg não executou (arquitetura/libc da host?)');
  console.log('✅ ffmpeg/ffprobe locais prontos: ' + v.slice(0, 60));
  return v;
}

// Prepara os três (uma vez por processo; chamadas seguintes
// devolvem o mesmo resultado). Nunca lança: devolve o estado.
function prepararBinarios() {
  if (preparacao) return preparacao;
  preparacao = (async () => {
    try { fs.mkdirSync(DIR_BIN, { recursive: true }); } catch (e) {}
    porNoPath();
    for (const nome of ['ffmpeg', 'ffprobe', 'yt-dlp']) estado[nome] = await versaoDe(nome);
    if (podeBaixar) {
      if (!estado['yt-dlp']) {
        try { estado['yt-dlp'] = await baixarYtDlp(); estado.origem['yt-dlp'] = 'local (database/bin)'; }
        catch (e) { console.log('⚠️ Não consegui baixar o yt-dlp pra host: ' + e.message + ' — $play usa o plano B.'); }
      }
      if (!estado.ffmpeg || !estado.ffprobe) {
        try {
          await baixarFfmpeg();
          estado.ffmpeg = await versaoDe('ffmpeg');
          estado.ffprobe = await versaoDe('ffprobe');
        } catch (e) { console.log('⚠️ Não consegui baixar ffmpeg/ffprobe pra host: ' + e.message + ' — validação em JS segura o básico.'); }
      }
    }
    return estado;
  })().catch(() => estado);
  return preparacao;
}
async function garantirBinario(nome) {
  const e = await prepararBinarios();
  return !!(e && e[nome]);
}
function estadoBinarios() { return { ...estado, origem: { ...estado.origem }, termux: ehTermux, podeBaixar }; }

module.exports = { prepararBinarios, garantirBinario, estadoBinarios, DIR_BIN };

if (require.main === module) {
  prepararBinarios().then((e) => {
    for (const nome of ['ffmpeg', 'ffprobe', 'yt-dlp']) {
      console.log((e[nome] ? '✅ ' : '❌ ') + nome + (e[nome] ? ': ' + String(e[nome]).slice(0, 70) + ' (' + (e.origem[nome] || '?') + ')' : ': não encontrado'));
    }
  });
}
