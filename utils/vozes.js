// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Vozes/efeitos de áudio de verdade ($voz): pega um áudio
// respondido ou texto (TTS PT-BR) e aplica efeito com ffmpeg
// (pitch/eco/chorus/bandpass), devolvendo nota de voz opus
// mono 48kHz validada no ffprobe — nunca áudio 0:00.
// Sem rubberband (nem todo ffmpeg de Termux traz): pitch é
// asetrate+aresample e o tempo volta com atempo.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const execFileAsync = promisify(execFile);

// pitch(f): sobe/desce o tom f vezes mantendo a duração.
// pitchTempo(f,t): tom f e velocidade t (t>1 mais rápido).
const pitch = (f) => `asetrate=48000*${f},aresample=48000,atempo=${(1 / f).toFixed(3)}`;
const pitchTempo = (f, t) => `asetrate=48000*${f},aresample=48000,atempo=${(t / f).toFixed(3)}`;

const VOZES = {
  esquilo:    { emoji: '🐿️', nome: 'Esquilo (Alvin)', filtro: pitchTempo(2.0, 1.35) },
  alienigena: { emoji: '👽', nome: 'Alienígena', filtro: `${pitch(1.25)},vibrato=f=9:d=0.6,chorus=0.6:0.9:55:0.4:0.25:2,aecho=0.8:0.7:90:0.35,apad=pad_dur=0.6` },
  robo:       { emoji: '🤖', nome: 'Robô', filtro: `${pitch(0.85)},acrusher=bits=7:mix=0.55:mode=log,tremolo=f=28:d=0.55,aphaser=in_gain=0.6:out_gain=0.8:delay=2:decay=0.5:speed=0.6` },
  monstro:    { emoji: '👹', nome: 'Monstro', filtro: `${pitchTempo(0.5, 0.85)},aecho=0.8:0.8:70:0.4,bass=g=8,apad=pad_dur=0.5` },
  crianca:    { emoji: '🧸', nome: 'Criança', filtro: pitch(1.45) },
  idoso:      { emoji: '👴', nome: 'Idoso', filtro: `${pitchTempo(0.82, 0.72)},vibrato=f=5:d=0.35,treble=g=-6` },
  fantasma:   { emoji: '👻', nome: 'Fantasma', filtro: `${pitchTempo(0.72, 0.8)},vibrato=f=4:d=0.5,aecho=0.8:0.85:180|320:0.45|0.3,apad=pad_dur=1.2` },
  caverna:    { emoji: '🕳️', nome: 'Caverna (eco)', filtro: 'aecho=0.8:0.9:220|450|700:0.5|0.35|0.22,apad=pad_dur=1.6' },
  telefone:   { emoji: '☎️', nome: 'Telefone antigo', filtro: 'highpass=f=420,lowpass=f=3200,acrusher=bits=9:mix=0.4:mode=log' },
  megafone:   { emoji: '📣', nome: 'Megafone', filtro: 'highpass=f=650,lowpass=f=3800,acrusher=bits=8:mix=0.5:mode=log,volume=1.6' },
  reverso:    { emoji: '⏪', nome: 'Reverso', filtro: 'areverse' },
  rapido:     { emoji: '⚡', nome: 'Rápido', filtro: pitchTempo(1.25, 1.9) },
  lento:      { emoji: '🐌', nome: 'Lento', filtro: pitchTempo(0.78, 0.55) },
  // Caricaturas de brincadeira (efeito no áudio, não é a voz
  // de verdade de ninguém): lula grave/arrastado/rouco,
  // bolsonaro agudo/nasal/rápido/comprimido.
  lula:       { emoji: '🦑', nome: 'Lula (brincadeira)', filtro: `${pitchTempo(0.78, 0.84)},bass=g=7,treble=g=-5,acrusher=bits=10:mix=0.28:mode=log,vibrato=f=4.5:d=0.18` },
  bolsonaro:  { emoji: '🇧🇷', nome: 'Bolsonaro (brincadeira)', filtro: `${pitchTempo(1.18, 1.2)},highpass=f=280,equalizer=f=1300:width_type=o:width=1.2:g=7,treble=g=3,acompressor=threshold=-18dB:ratio=4:attack=5:release=120` },
};
// Apelidos fáceis (sem acento, minúsculo).
const APELIDOS = {
  alvin: 'esquilo', chipmunk: 'esquilo', et: 'alienigena', alien: 'alienigena',
  grave: 'monstro', demonio: 'monstro', agudo: 'crianca', fino: 'crianca',
  velho: 'idoso', eco: 'caverna', reversa: 'reverso', invertido: 'reverso',
  lulinha: 'lula', bolso: 'bolsonaro', mito: 'bolsonaro', jair: 'bolsonaro',
};

function normalizar(t) {
  return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}
function acharVoz(nome) {
  const n = normalizar(nome).replace(/\s+/g, '');
  if (VOZES[n]) return n;
  if (APELIDOS[n]) return APELIDOS[n];
  return null;
}

async function duracaoDe(arquivo) {
  const { stdout } = await execFileAsync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1', arquivo,
  ], { timeout: 20000 });
  const d = parseFloat(String(stdout).trim());
  return Number.isFinite(d) ? d : 0;
}

// Aplica o efeito e devolve { buffer, segundos } opus validado,
// ou null se o ffmpeg recusar/gerar lixo.
async function aplicarVoz(bufEntrada, chave) {
  const voz = VOZES[chave];
  if (!voz || !bufEntrada || bufEntrada.length < 512) return null;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'm4voz-'));
  const entrada = path.join(tmp, 'in.audio');
  const saida = path.join(tmp, 'out.ogg');
  try {
    fs.writeFileSync(entrada, bufEntrada);
    const filtro = `aresample=48000,${voz.filtro},alimiter=limit=0.95`;
    await execFileAsync('ffmpeg', [
      '-y', '-i', entrada, '-map', '0:a:0', '-vn', '-af', filtro,
      '-ar', '48000', '-ac', '1', '-c:a', 'libopus', '-b:a', '48k',
      '-vbr', 'on', '-application', 'audio', '-f', 'ogg', saida,
    ], { timeout: 90000 });
    if (!fs.existsSync(saida)) return null;
    const buffer = fs.readFileSync(saida);
    if (buffer.length < 512) return null;
    const segundos = await duracaoDe(saida).catch(() => 0);
    if (!(segundos > 0.25) || segundos > 240) return null;
    return { buffer, segundos };
  } catch (e) {
    console.log(`⚠️ $voz ${chave}: ffmpeg falhou (${e && e.message || e})`);
    return null;
  } finally {
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
  }
}

// TTS PT-BR igual ao $audio (Google, sem chave, fonte reserva).
const FONTES = [
  { url: 'https://translate.google.com/translate_tts', client: 'tw-ob' },
  { url: 'https://translate.googleapis.com/translate_tts', client: 'gtx' },
];
async function ttsMp3(texto) {
  const axios = require('axios');
  const partes = [];
  let atual = '';
  for (const palavra of texto.split(/\s+/)) {
    if ((atual + ' ' + palavra).trim().length > 190) { if (atual) partes.push(atual.trim()); atual = palavra; }
    else atual = (atual + ' ' + palavra).trim();
  }
  if (atual) partes.push(atual.trim());
  let ultimoErro = null;
  for (const fonte of FONTES) {
    try {
      const bufs = [];
      for (const p of partes) {
        const r = await axios.get(fonte.url, {
          params: { ie: 'UTF-8', tl: 'pt-BR', client: fonte.client, q: p },
          responseType: 'arraybuffer', timeout: 20000,
          headers: { 'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36' },
        });
        const buf = Buffer.from(r.data);
        const ehMp3 = buf.length >= 512 && (buf.toString('latin1', 0, 3) === 'ID3' || (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0));
        if (!ehMp3) throw new Error('resposta não é MP3');
        bufs.push(buf);
      }
      return Buffer.concat(bufs);
    } catch (e) { ultimoErro = e; }
  }
  console.log('❌ $voz TTS: nenhuma fonte respondeu:', ultimoErro && ultimoErro.message || ultimoErro);
  return null;
}

module.exports = { VOZES, acharVoz, aplicarVoz, ttsMp3, normalizar };
