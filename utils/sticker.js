// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Figurinhas: foto -> estática, vídeo/GIF -> animada, sempre
// 512x512 e dentro dos limites que o WhatsApp aceita salvar
// (estática <= 100KB, animada <= 500KB). A bio (pack/autor) vai
// no EXIF do WebP no formato exato que o WhatsApp lê; na
// figurinha com som, o EXIF também carrega o hash do áudio.
const config = require('../config');
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFile } = require('child_process');
const { promisify } = require('util');
const execFileAsync = promisify(execFile);

const MSG_SEM_FFMPEG = 'Eita, falta o conversor de figurinha no aparelho 😅\n━━━━━━━━━━━━━━━\nNo Termux, cola esse comando e aperta Enter:\n\npkg install ffmpeg -y\n\nQuando terminar, manda a foto ou o vídeo de novo com $s que eu faço a figurinha! 🎨';
const LIMITE_ESTATICA = 100000;
const LIMITE_ANIMADA = 500000;
const LIMITE_AUDIO_SOM = 950000;
const RESERVA_EXIF = 4096;

let ffmpegOK = null;
async function temFfmpeg() {
  if (ffmpegOK !== null) return ffmpegOK;
  try { await execFileAsync('ffmpeg', ['-version'], { timeout: 5000 }); ffmpegOK = true; }
  catch (e) { ffmpegOK = false; }
  return ffmpegOK;
}

function detectarTipo(buf) {
  if (!buf || buf.length < 12) return { ext: 'bin', animado: false };
  const h = buf.subarray(0, 12);
  if (h[0] === 0xff && h[1] === 0xd8) return { ext: 'jpg', animado: false };
  if (h.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { ext: 'png', animado: false };
  if (h.subarray(0, 4).toString() === 'GIF8') return { ext: 'gif', animado: true };
  if (h.subarray(0, 4).toString() === 'RIFF' && h.subarray(8, 12).toString() === 'WEBP') {
    const info = analisarWebp(buf);
    return { ext: 'webp', animado: !!(info && info.animado) };
  }
  if (h.subarray(4, 8).toString() === 'ftyp') return { ext: 'mp4', animado: true };
  if (h.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3]))) return { ext: 'webm', animado: true };
  return { ext: 'bin', animado: false };
}

// ---------- WebP: leitura/validação de chunks ----------
function analisarWebp(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 20) return null;
  if (buf.toString('latin1', 0, 4) !== 'RIFF' || buf.toString('latin1', 8, 12) !== 'WEBP') return null;
  const riffSize = buf.readUInt32LE(4);
  if (riffSize + 8 > buf.length) return null;
  const chunks = [];
  let pos = 12;
  const fim = riffSize + 8;
  while (pos + 8 <= fim) {
    const tipo = buf.toString('latin1', pos, pos + 4);
    const tamanho = buf.readUInt32LE(pos + 4);
    const inicioDados = pos + 8;
    const fimDados = inicioDados + tamanho;
    if (fimDados > fim) return null;
    chunks.push({ tipo, dados: buf.subarray(inicioDados, fimDados) });
    pos = fimDados + (tamanho % 2);
  }
  if (!chunks.length) return null;

  let largura = 0, altura = 0, alfa = false;
  const vp8x = chunks.find(c => c.tipo === 'VP8X');
  const vp8l = chunks.find(c => c.tipo === 'VP8L');
  const vp8 = chunks.find(c => c.tipo === 'VP8 ');
  if (vp8x && vp8x.dados.length >= 10) {
    alfa = !!(vp8x.dados[0] & 0x10);
    largura = 1 + vp8x.dados.readUIntLE(4, 3);
    altura = 1 + vp8x.dados.readUIntLE(7, 3);
  } else if (vp8l && vp8l.dados.length >= 5 && vp8l.dados[0] === 0x2f) {
    const v = vp8l.dados.readUInt32LE(1);
    largura = (v & 0x3fff) + 1;
    altura = ((v >> 14) & 0x3fff) + 1;
    alfa = !!((v >> 28) & 1);
  } else if (vp8 && vp8.dados.length >= 10) {
    largura = vp8.dados.readUInt16LE(6) & 0x3fff;
    altura = vp8.dados.readUInt16LE(8) & 0x3fff;
  }
  if (chunks.some(c => c.tipo === 'ALPH')) alfa = true;
  const quadros = chunks.filter(c => c.tipo === 'ANMF');
  const animado = chunks.some(c => c.tipo === 'ANIM') && quadros.length > 0;
  let duracaoMs = 0;
  for (const q of quadros) {
    if (q.dados.length >= 16) duracaoMs += q.dados.readUIntLE(12, 3);
  }
  const exifChunk = chunks.find(c => c.tipo === 'EXIF');
  return {
    chunks, largura, altura, alfa, animado,
    quadros: quadros.length, duracaoMs,
    exif: exifChunk ? lerExifPayload(exifChunk.dados) : null,
    tamanho: buf.length,
  };
}

function validarFigurinha(buf, opcoes = {}) {
  const info = analisarWebp(buf);
  if (!info) return { ok: false, motivo: 'webp inválido', info: null };
  const limite = opcoes.maxBytes || (info.animado ? LIMITE_ANIMADA : LIMITE_ESTATICA);
  if (info.largura !== 512 || info.altura !== 512) {
    return { ok: false, motivo: `dimensão ${info.largura}x${info.altura} (precisa 512x512)`, info };
  }
  if (buf.length > limite) {
    return { ok: false, motivo: `figurinha com ${buf.length} bytes (limite ${limite})`, info };
  }
  if (opcoes.animado === true && !info.animado) return { ok: false, motivo: 'figurinha não é animada', info };
  if (opcoes.animado === false && info.animado) return { ok: false, motivo: 'figurinha é animada', info };
  if (opcoes.exigirExif && !info.exif) return { ok: false, motivo: 'EXIF da bio ausente ou ilegível', info };
  return { ok: true, info };
}

// ---------- EXIF da bio (pack/autor) ----------
// Formato que o WhatsApp lê: TIFF com uma entrada, tag 0x5741,
// tipo 7 (undefined), contagem = tamanho do JSON e offset
// apontando EXATAMENTE para onde o JSON começa.
// - Figurinha comum: little-endian, cabeçalho de 22 bytes,
//   JSON logo depois (offset 22).
// - Figurinha com som: big-endian, cabeçalho de 26 bytes
//   (com o campo "next IFD" zerado), JSON no offset 26 e
//   incluindo "sound-sha256" (base64 do SHA-256 do áudio).
// A versão antiga gravava 4 bytes zerados a mais e o offset
// apontava pra esses zeros: o WhatsApp lia lixo e a bio
// (pack/autor embaixo da figurinha) nunca aparecia.
function textoBio(valor, padrao) {
  const t = String(valor == null ? '' : valor).replace(/\s+/g, ' ').trim();
  return (t || padrao).slice(0, 128);
}

function packId(pack, author) {
  // ID estável por pack+autor: figurinhas do mesmo pack ficam
  // agrupadas e a bio é reconhecida pelo WhatsApp.
  const h = crypto.createHash('sha256').update(pack + '\0' + author).digest();
  h[6] = (h[6] & 0x0f) | 0x50;
  h[8] = (h[8] & 0x3f) | 0x80;
  const hex = h.subarray(0, 16).toString('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function montarExif(pack, author, opcoes = {}) {
  pack = textoBio(pack, config.botName || 'M4 BOT');
  author = textoBio(author, config.botName || 'M4 BOT');
  const dados = {
    'sticker-pack-id': packId(pack, author),
    'sticker-pack-name': pack,
    'sticker-pack-publisher': author,
  };
  if (Array.isArray(opcoes.emojis) && opcoes.emojis.length) dados.emojis = opcoes.emojis;
  if (opcoes.soundSha256) dados['sound-sha256'] = String(opcoes.soundSha256);
  const json = Buffer.from(JSON.stringify(dados), 'utf8');

  if (opcoes.soundSha256) {
    const head = Buffer.alloc(26);
    head.write('MM', 0, 'latin1');
    head.writeUInt16BE(0x002a, 2);
    head.writeUInt32BE(8, 4);        // offset do IFD
    head.writeUInt16BE(1, 8);        // 1 entrada
    head.writeUInt16BE(0x5741, 10);  // tag da bio
    head.writeUInt16BE(7, 12);       // tipo undefined
    head.writeUInt32BE(json.length, 14);
    head.writeUInt32BE(26, 18);      // JSON começa no byte 26
    head.writeUInt32BE(0, 22);       // sem próximo IFD
    return Buffer.concat([head, json]);
  }

  const head = Buffer.alloc(22);
  head.write('II', 0, 'latin1');
  head.writeUInt16LE(0x002a, 2);
  head.writeUInt32LE(8, 4);          // offset do IFD
  head.writeUInt16LE(1, 8);          // 1 entrada
  head.writeUInt16LE(0x5741, 10);    // tag da bio
  head.writeUInt16LE(7, 12);         // tipo undefined
  head.writeUInt32LE(json.length, 14);
  head.writeUInt32LE(22, 18);        // JSON começa no byte 22
  return Buffer.concat([head, json]);
}

function lerExifPayload(exif) {
  try {
    if (!Buffer.isBuffer(exif) || exif.length < 22) return null;
    const ordem = exif.toString('latin1', 0, 2);
    const be = ordem === 'MM';
    if (!be && ordem !== 'II') return null;
    const u16 = be ? o => exif.readUInt16BE(o) : o => exif.readUInt16LE(o);
    const u32 = be ? o => exif.readUInt32BE(o) : o => exif.readUInt32LE(o);
    if (u16(2) !== 0x002a) return null;
    const ifd = u32(4);
    if (ifd + 2 > exif.length) return null;
    const entradas = u16(ifd);
    for (let i = 0; i < entradas; i++) {
      const e = ifd + 2 + i * 12;
      if (e + 12 > exif.length) return null;
      if (u16(e) !== 0x5741 || u16(e + 2) !== 7) continue;
      const count = u32(e + 4);
      const offset = u32(e + 8);
      if (!count || offset + count > exif.length) return null;
      const dados = JSON.parse(exif.subarray(offset, offset + count).toString('utf8'));
      if (!dados || typeof dados !== 'object') return null;
      return {
        id: dados['sticker-pack-id'] || '',
        pack: dados['sticker-pack-name'] || '',
        author: dados['sticker-pack-publisher'] || '',
        emojis: dados.emojis || [],
        soundSha256: dados['sound-sha256'] || '',
      };
    }
    return null;
  } catch (e) { return null; }
}

function lerExif(webp) {
  const info = analisarWebp(webp);
  return info ? info.exif : null;
}

function montarChunk(tipo, dados) {
  const head = Buffer.alloc(8);
  head.write(tipo, 0, 'latin1');
  head.writeUInt32LE(dados.length, 4);
  const partes = [head, dados];
  if (dados.length % 2) partes.push(Buffer.from([0]));
  return Buffer.concat(partes);
}

function adicionarExif(webp, pack, author, opcoes = {}) {
  const info = analisarWebp(webp);
  if (!info || !info.largura || !info.altura) return null;
  pack = textoBio(pack, config.botName || 'M4 BOT');
  author = textoBio(author, config.botName || 'M4 BOT');
  const exif = montarExif(pack, author, opcoes);

  // VP8X refeito com as flags certas (animação/alfa/EXIF) e a
  // dimensão real; chunks na ordem que o WhatsApp espera.
  const vp8x = Buffer.alloc(10);
  vp8x[0] = (info.animado ? 0x02 : 0) | 0x08 | (info.alfa ? 0x10 : 0);
  vp8x.writeUIntLE(info.largura - 1, 4, 3);
  vp8x.writeUIntLE(info.altura - 1, 7, 3);

  const ordem = ['ICCP', 'ANIM', 'ANMF', 'ALPH', 'VP8 ', 'VP8L'];
  const mantidos = info.chunks.filter(c => c.tipo !== 'VP8X' && c.tipo !== 'EXIF');
  const principais = [];
  for (const tipo of ordem) {
    for (const c of mantidos.filter(x => x.tipo === tipo)) principais.push(c);
  }
  const outros = mantidos.filter(c => !ordem.includes(c.tipo) && c.tipo !== 'XMP ');
  const xmp = mantidos.filter(c => c.tipo === 'XMP ');

  const corpo = Buffer.concat([
    montarChunk('VP8X', vp8x),
    ...principais.map(c => montarChunk(c.tipo, c.dados)),
    ...outros.map(c => montarChunk(c.tipo, c.dados)),
    montarChunk('EXIF', exif),
    ...xmp.map(c => montarChunk(c.tipo, c.dados)),
  ]);
  const riff = Buffer.alloc(12);
  riff.write('RIFF', 0, 'latin1');
  riff.writeUInt32LE(corpo.length + 4, 4);
  riff.write('WEBP', 8, 'latin1');
  const saida = Buffer.concat([riff, corpo]);

  // Confere de volta: se a bio não reler igual, não entrega.
  const relido = lerExif(saida);
  if (!relido || relido.pack !== pack || relido.author !== author) return null;
  if (opcoes.soundSha256 && relido.soundSha256 !== String(opcoes.soundSha256)) return null;
  return saida;
}

// ---------- Conversão com ffmpeg, já mirando o limite ----------
async function converterFfmpeg(buf, opcoes = {}) {
  if (!await temFfmpeg()) return null;
  const tipo = detectarTipo(buf);
  const animado = typeof opcoes.animado === 'boolean' ? opcoes.animado : tipo.animado;
  const maxBytes = opcoes.maxBytes || (animado ? LIMITE_ANIMADA : LIMITE_ESTATICA);
  const alvo = Math.max(10000, maxBytes - RESERVA_EXIF);
  const maxSeg = opcoes.maxSegundos || (animado ? 10 : 0);
  // Figurinha QUADRADA de verdade, preenchendo o 512x512 inteiro:
  // corta o centro no formato quadrado (sem deformar) e amplia.
  // Antes era scale decrease + pad transparente: o arquivo era
  // 512x512, mas a imagem ficava um retângulo no meio com faixa
  // vazia em volta — no WhatsApp parecia figurinha retangular.
  // Nas últimas tentativas reduz e volta pra 512 (mais leve,
  // continua quadrada e cheia).
  const filtroDe = lado => `crop='min(iw,ih)':'min(iw,ih)',scale=${lado}:${lado}${lado !== 512 ? ',scale=512:512' : ''},format=rgba`;
  // v2.18.50 VELOCIDADE: compression_level 6 do libwebp era o
  // gargalo (animada de 6s: ~17s aqui na VM, muito mais no
  // celular) e a escada fazia ate 8 conversoes inteiras.
  // Nivel 1 converte ~10x mais rapido com qualidade visivel
  // igual; se passar do limite, a proxima tentativa e
  // CALCULADA pelo quanto passou (q/fps caem de uma vez),
  // no maximo 3 conversoes.
  let tentativaAtual = animado
    ? (maxSeg <= 5 ? { fps: 14, q: 55 } : { fps: 11, q: 50 })
    : { q: 78 };
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'm4fig-'));
  const entrada = path.join(tmp, 'in.' + (tipo.ext === 'bin' ? 'mp4' : tipo.ext));
  const saida = path.join(tmp, 'out.webp');
  try {
    fs.writeFileSync(entrada, buf);
    let menor = null;
    for (let rodada = 0; rodada < 3; rodada++) {
      const t = tentativaAtual;
      const args = ['-y'];
      // WebP/GIF animado: sem ignore_loop o ffmpeg de alguns
      // aparelhos lê só o primeiro quadro e a figurinha sai parada.
      if (tipo.ext === 'webp' || tipo.ext === 'gif') args.push('-ignore_loop', '0');
      args.push('-i', entrada);
      if (animado && maxSeg) args.push('-t', String(maxSeg));
      const filtro = filtroDe(t.lado || 512);
      args.push('-vf', animado ? `fps=${t.fps},${filtro}` : filtro, '-an');
      if (animado) {
        // libwebp_anim nem sempre existe no ffmpeg do Termux; o
        // libwebp comum também grava animação com -loop 0.
        args.push('-c:v', t.encoder || 'libwebp_anim', '-lossless', '0', '-q:v', String(t.q),
          '-compression_level', '1', '-loop', '0');
      } else {
        args.push('-frames:v', '1', '-c:v', 'libwebp', '-lossless', '0',
          '-q:v', String(t.q), '-compression_level', '1');
      }
      args.push(saida);
      try { await execFileAsync('ffmpeg', args, { timeout: animado ? 45000 : 20000 }); }
      catch (e) {
        if (animado && !t.encoder) {
          const args2 = args.map(a => a === 'libwebp_anim' ? 'libwebp' : a);
          try { await execFileAsync('ffmpeg', args2, { timeout: 45000 }); }
          catch (e2) { continue; }
        } else continue;
      }
      if (!fs.existsSync(saida)) continue;
      const webp = fs.readFileSync(saida);
      const v = validarFigurinha(webp, { animado, maxBytes: alvo });
      if (!v.ok) {
        if (v.info && v.info.largura === 512 && (!menor || webp.length < menor.length)) menor = webp;
        // Video parado/curto: o ffmpeg junta os quadros iguais e
        // sai figurinha estatica valida. Melhor entregar ela do
        // que falhar (era o $s de video nao convertendo).
        if (animado && validarFigurinha(webp, { animado: false, maxBytes: alvo }).ok) return webp;
        // Calcula a proxima tentativa pelo excesso: passou o
        // dobro, q e fps caem forte de uma vez (sem escada).
        const razao = Math.max(0.15, Math.min(0.95, alvo / Math.max(1, webp.length)));
        const novoQ = Math.max(8, Math.floor(t.q * Math.pow(razao, 0.65)));
        tentativaAtual = animado
          ? { fps: Math.max(5, Math.floor(t.fps * (razao < 0.55 ? 0.7 : 0.9))), q: novoQ,
              ...(razao < 0.35 ? { lado: 384 } : {}) }
          : { q: novoQ, ...(razao < 0.3 ? { lado: 384 } : {}) };
        continue;
      }
      return webp;
    }
    // Nenhuma tentativa coube no limite: devolve null pra quem
    // chamou cair no plano B, em vez de mandar figurinha que o
    // WhatsApp não salva ("arquivo muito grande").
    if (menor) console.log(`⚠️ figurinha não coube em ${maxBytes} bytes (menor tentativa: ${menor.length} bytes)`);
    return null;
  } finally {
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
  }
}

function bioDoMsg(msg, bio) {
  const nome = textoBio(msg && msg.pushName, 'Membro');
  return {
    pack: textoBio(bio && bio.pack, config.botName || 'M4 BOT'),
    author: textoBio(bio && bio.author, nome),
  };
}

async function criarFigurinhaBuffer(buf, msg, bio, opcoes = {}) {
  const { pack, author } = bioDoMsg(msg, bio);
  // Já é figurinha WebP válida: só troca a bio, sem depender de
  // ffmpeg. É o caminho do $take/$rename e do $s respondendo
  // figurinha — converter de novo era onde quebrava no celular.
  const tipo = detectarTipo(buf);
  if (tipo.ext === 'webp') {
    const info = analisarWebp(buf);
    const querAnimado = typeof opcoes.animado === 'boolean' ? opcoes.animado : null;
    if (info && info.largura === 512 && info.altura === 512 &&
        (querAnimado === null || querAnimado === info.animado) &&
        buf.length <= (opcoes.maxBytes || (info.animado ? LIMITE_ANIMADA : LIMITE_ESTATICA))) {
      const direto = adicionarExif(buf, pack, author, opcoes.exif || {});
      if (direto && validarFigurinha(direto, { maxBytes: opcoes.maxBytes, exigirExif: true }).ok) return direto;
    }
  }
  const webp = await converterFfmpeg(buf, opcoes);
  if (!webp) return null;
  const comExif = adicionarExif(webp, pack, author, opcoes.exif || {});
  if (!comExif) return null;
  const v = validarFigurinha(comExif, { maxBytes: opcoes.maxBytes, exigirExif: true });
  return v.ok ? comExif : null;
}

async function makeSticker(sock, jid, buf, msg, quoted, bio) {
  const opts = quoted === false ? {} : { quoted: quoted || msg };
  const { pack, author } = bioDoMsg(msg, bio);
  const webp = await criarFigurinhaBuffer(buf, msg, { pack, author });
  if (webp) {
    await sock.sendMessage(jid, { sticker: webp }, opts);
    return true;
  }
  // Plano B sem ffmpeg: wa-sticker-formatter (só estática e só
  // se couber no limite com a bio legível).
  if (!detectarTipo(buf).animado) {
    try {
      const { Sticker, StickerTypes } = require('wa-sticker-formatter');
      const out = await new Sticker(buf, {
        pack, author, type: StickerTypes.CROPPED, categories: ['🤖'],
        id: packId(pack, author), quality: 70,
      }).toBuffer();
      const comExif = adicionarExif(Buffer.from(out), pack, author);
      const v = comExif && validarFigurinha(comExif, { animado: false, exigirExif: true });
      if (v && v.ok) {
        await sock.sendMessage(jid, { sticker: comExif }, opts);
        return true;
      }
    } catch (e) { /* sem formatter/sharp: cai no aviso abaixo */ }
  }
  if (!await temFfmpeg()) {
    await sock.sendMessage(jid, { text: MSG_SEM_FFMPEG }, opts);
    return false;
  }
  console.log('⚠️ figurinha: conversão falhou (tipo ' + detectarTipo(buf).ext + ', ' + buf.length + ' bytes)');
  await sock.sendMessage(jid, { text: 'Eita, não consegui converter essa mídia em figurinha que o WhatsApp salva 😅\n━━━━━━━━━━━━━━━\nTenta com outra foto, ou um vídeo mais curtinho (até 10 segundos) com $s' }, opts);
  return false;
}

// ---------- Áudio (opus pro som embutido, mp3 pro pareado) ----------
function analisarAudioOpus(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 64) return null;
  if (buf.toString('latin1', 0, 4) !== 'OggS') return null;
  const cab = buf.indexOf(Buffer.from('OpusHead', 'latin1'));
  if (cab < 0 || cab + 19 > buf.length) return null;
  const canais = buf[cab + 9];
  const sampleRate = buf.readUInt32LE(cab + 12);
  // Duração real: granule position da última página Ogg / 48000.
  let pos = 0, granule = null;
  while (pos + 27 <= buf.length && buf.toString('latin1', pos, pos + 4) === 'OggS') {
    const g = buf.readBigUInt64LE(pos + 6);
    if (g !== 0xffffffffffffffffn) granule = g;
    const nSeg = buf[pos + 26];
    if (pos + 27 + nSeg > buf.length) break;
    let dados = 0;
    for (let i = 0; i < nSeg; i++) dados += buf[pos + 27 + i];
    const proxima = pos + 27 + nSeg + dados;
    if (proxima <= pos || proxima > buf.length) break;
    pos = proxima;
  }
  const segundos = granule !== null ? Number(granule) / 48000 : 0;
  return { canais, sampleRate, segundos, tamanho: buf.length };
}

async function extrairAudioInfo(buf, segundosMax, formato) {
  if (!await temFfmpeg()) return null;
  const tipo = detectarTipo(buf);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'm4aud-'));
  const entrada = path.join(tmp, 'in.' + (tipo.ext === 'bin' ? 'mp4' : tipo.ext));
  const opus = formato === 'opus';
  const saida = path.join(tmp, opus ? 'out.ogg' : 'out.mp3');
  try {
    fs.writeFileSync(entrada, buf);
    // Opus: corte do silencio inicial (loudnorm saiu na v2.18.50:
    // era a parte lenta da conversao no celular); se o ffmpeg recusar o filtro,
    // cai pra conversão simples. Valida duração real no fim.
    const tentativas = opus
      ? [{ b: '48k', af: 'silenceremove=start_periods=1:start_threshold=-50dB' },
         { b: '48k', af: null }, { b: '32k', af: null }]
      : [{ b: '128k', af: null }];
    for (const t of tentativas) {
      const args = ['-y', '-i', entrada, '-map', '0:a:0', '-vn'];
      if (segundosMax) args.push('-t', String(segundosMax));
      if (t.af) args.push('-af', t.af);
      if (opus) {
        // Mono 48kHz é o formato do áudio de figurinha do WhatsApp.
        args.push('-ar', '48000', '-ac', '1', '-c:a', 'libopus', '-b:a', t.b,
          '-vbr', 'on', '-application', 'audio', '-f', 'ogg');
      } else {
        args.push('-ar', '44100', '-ac', '2', '-c:a', 'libmp3lame', '-b:a', t.b, '-f', 'mp3');
      }
      args.push(saida);
      try { await execFileAsync('ffmpeg', args, { timeout: 60000 }); }
catch (e) { continue; }
      if (!fs.existsSync(saida)) continue;
      const audio = fs.readFileSync(saida);
      if (audio.length < 512) continue;
      if (opus) {
        const info = analisarAudioOpus(audio);
        if (!info || info.sampleRate !== 48000 || info.canais !== 1) continue;
        if (!(info.segundos > 0.2)) continue;
        if (segundosMax && info.segundos > segundosMax + 0.6) continue;
        return { buffer: audio, segundos: info.segundos, mimetype: 'audio/ogg; codecs=opus' };
      }
      return { buffer: audio, segundos: segundosMax || 0, mimetype: 'audio/mpeg' };
    }
    return null;
  } catch (e) {
    return null;
  } finally {
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
  }
}

async function extrairAudio(buf, segundosMax, formato) {
  const info = await extrairAudioInfo(buf, segundosMax, formato);
  return info ? info.buffer : null;
}

// ---------- Figurinha com som embutido (sound sticker) ----------
function conferirMidiaPreparada(conteudo, buffer, mimetype, rotulo) {
  if (!conteudo) throw new Error(rotulo + ': prepareWAMessageMedia não devolveu conteúdo');
  const faltando = [];
  if (!conteudo.url || typeof conteudo.url !== 'string') faltando.push('url');
  if (!conteudo.directPath || typeof conteudo.directPath !== 'string') faltando.push('directPath');
  for (const campo of ['mediaKey', 'fileSha256', 'fileEncSha256']) {
    const v = conteudo[campo];
    if (!v || Buffer.from(v).length !== 32) faltando.push(campo);
  }
  if (conteudo.mimetype !== mimetype) faltando.push('mimetype');
  if (Number(conteudo.fileLength) !== buffer.length) faltando.push('fileLength');
  if (!(Number(conteudo.mediaKeyTimestamp) > 0)) faltando.push('mediaKeyTimestamp');
  if (!faltando.length) {
    const sha = crypto.createHash('sha256').update(buffer).digest();
    if (!sha.equals(Buffer.from(conteudo.fileSha256))) faltando.push('fileSha256 não bate com o arquivo');
  }
  if (faltando.length) throw new Error(rotulo + ' inválida (' + faltando.join(', ') + ')');
}

async function enviarFigurinhaComSom(sock, jid, webpBuf, audioBuf, msg, bio, opcoes = {}) {
  if (!sock || typeof sock.relayMessage !== 'function') throw new Error('sem relayMessage');
  if (typeof sock.waUploadToServer !== 'function') throw new Error('sem upload de mídia');
  const userJid = sock.user && sock.user.id;
  if (!userJid) throw new Error('sem usuário do bot');
  // Animada: som de até 5s. Estática (foto + áudio marcado):
  // o WhatsApp aceita até 10s de som.
  const animado = opcoes.animado !== false;
  const maxSegundosAudio = opcoes.maxSegundosAudio || (animado ? 5 : 10);

  const audioInfo = analisarAudioOpus(audioBuf);
  if (!audioInfo || audioInfo.sampleRate !== 48000) throw new Error('áudio não é opus 48kHz válido');
  if (!(audioInfo.segundos > 0) || audioInfo.segundos > maxSegundosAudio + 0.5) {
    throw new Error(`áudio com ${audioInfo.segundos.toFixed(1)}s (máx ${maxSegundosAudio}s)`);
  }
  if (audioBuf.length > LIMITE_AUDIO_SOM) throw new Error(`áudio com ${audioBuf.length} bytes (grande demais)`);

  const existente = lerExif(webpBuf);
  const { pack, author } = bioDoMsg(msg, bio || (existente ? { pack: existente.pack, author: existente.author } : null));
  const soundSha256 = crypto.createHash('sha256').update(audioBuf).digest('base64');
  // EXIF refeito com o hash do áudio: é assim que o WhatsApp
  // liga a figurinha ao som e mostra a bio dela.
  const webp = adicionarExif(webpBuf, pack, author, { soundSha256, emojis: ['🔊'] });
  if (!webp) throw new Error('não consegui gravar o EXIF da figurinha com som');
  const v = validarFigurinha(webp, { animado, maxBytes: animado ? LIMITE_ANIMADA : LIMITE_ESTATICA, exigirExif: true });
  if (!v.ok) throw new Error('figurinha com som inválida: ' + v.motivo);

  console.log(`🔊 $figaudio: montando sound sticker ${animado ? 'animada' : 'estática'} — figurinha ${Math.round(webp.length / 1024)}KB, áudio ${Math.round(audioBuf.length / 1024)}KB (${audioInfo.segundos.toFixed(1)}s), bio "${pack}" / "${author}"`);

  const { prepareWAMessageMedia, generateWAMessageFromContent } = require('baileys');
  const upload = sock.waUploadToServer.bind(sock);
  const stickerContent = await prepareWAMessageMedia(
    { sticker: webp, mimetype: 'image/webp', isAnimated: animado, width: 512, height: 512 },
    { upload, jid }
  );
  const audioContent = await prepareWAMessageMedia(
    {
      audio: audioBuf,
      mimetype: 'audio/ogg; codecs=opus',
      ptt: false,
      seconds: Math.max(1, Math.round(audioInfo.segundos)),
    },
    { upload, jid }
  );
  conferirMidiaPreparada(stickerContent && stickerContent.stickerMessage, webp, 'image/webp', 'figurinha');
  conferirMidiaPreparada(audioContent && audioContent.audioMessage, audioBuf, 'audio/ogg; codecs=opus', 'áudio');

  const stickerMessage = stickerContent.stickerMessage;
  stickerMessage.isAnimated = animado;
  stickerMessage.width = 512;
  stickerMessage.height = 512;
  stickerMessage.premium = 0;
  stickerMessage.emojis = '🔊';
  stickerMessage.stickerSentTs = Date.now();
  stickerMessage.audioMessage = audioContent.audioMessage;

  const conteudo = { audioStickerMessage: { message: { stickerMessage } } };
  const gerada = generateWAMessageFromContent(jid, conteudo, { userJid, quoted: msg });
  await sock.relayMessage(jid, gerada.message, { messageId: gerada.key.id });
  console.log('🔊 $figaudio: sound sticker enviada (url/directPath/mediaKey/hashes/fileLength conferidos nas duas mídias)');
  return gerada;
}

module.exports = {
  makeSticker, temFfmpeg, converterFfmpeg, extrairAudio, extrairAudioInfo,
  detectarTipo, adicionarExif, lerExif, criarFigurinhaBuffer,
  enviarFigurinhaComSom, validarFigurinha, analisarWebp, analisarAudioOpus,
  MSG_SEM_FFMPEG, LIMITE_ESTATICA, LIMITE_ANIMADA,
};
