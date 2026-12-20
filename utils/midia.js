// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Download de mídia marcada/respondida e leitura de legenda.
//
// BUG QUE ISSO CORRIGE: vários comandos chamavam
// sock.downloadMediaMessage(...), mas o Baileys 7 NÃO expõe esse
// método no socket — ele é uma função exportada do pacote. Resultado:
// figurinha, $ftmenu, $ftbv/$ftback e outros quebravam sempre no
// celular ("travado"), mesmo com a foto marcada certinho.
// Aqui a gente tenta, nesta ordem:
//  1) sock.downloadMediaMessage, se existir (mocks/versões futuras);
//  2) downloadContentFromMessage do Baileys (caminho oficial: baixa e
//     descriptografa usando url/directPath/mediaKey da própria mídia);
//  3) downloadMediaMessage exportado, com reuploadRequest.
// Desembrulha mensagem efêmera pra comando/mídia comum não
// sumirem dentro do embrulho. Visualização única é exceção:
// foto/vídeo de visualização única NÃO é baixado nem convertido
// por nenhum comando (nem virando figurinha) — quem mandou,
// mandou pra ver uma vez só. O desembrulho aqui serve só pra
// detectar o tipo (moderação/contador) e ler a legenda; a
// extração de mídia marca visualizacaoUnica e o baixarMidia
// recusa antes de qualquer download/cache.

const TIPOS = ['imageMessage', 'videoMessage', 'stickerMessage', 'audioMessage', 'documentMessage'];

const MSG_VISUALIZACAO_UNICA = '👁️ Foto/vídeo de visualização única não vira figurinha nem é revelado aqui. Manda a mídia normal que eu faço! 😄';

function erroVisualizacaoUnica() {
  const e = new Error(MSG_VISUALIZACAO_UNICA);
  e.code = 'VISUALIZACAO_UNICA';
  e.visualizacaoUnica = true;
  return e;
}

// Desembrulha contando se passou por visualização única.
function desembrulharInfo(message) {
  let m = message;
  let visualizacaoUnica = false;
  for (let i = 0; i < 6 && m && typeof m === 'object'; i++) {
    if (m.__visualizacaoUnica) visualizacaoUnica = true;
    const vu = m.viewOnceMessage?.message ||
      m.viewOnceMessageV2?.message ||
      m.viewOnceMessageV2Extension?.message;
    if (vu) { visualizacaoUnica = true; m = vu; continue; }
    const embrulho =
      m.ephemeralMessage?.message ||
      m.documentWithCaptionMessage?.message ||
      m.deviceSentMessage?.message ||
      m.editedMessage?.message?.protocolMessage?.editedMessage;
    if (!embrulho) break;
    m = embrulho;
  }
  m = m || {};
  // Flag direta na mídia (imageMessage.viewOnce etc.).
  if (!visualizacaoUnica) {
    for (const chave of TIPOS) {
      if (m[chave] && m[chave].viewOnce) { visualizacaoUnica = true; break; }
    }
  }
  return { mensagem: m, visualizacaoUnica };
}

function desembrulhar(message) {
  return desembrulharInfo(message).mensagem;
}

function ehVisualizacaoUnica(message) {
  return desembrulharInfo(message).visualizacaoUnica;
}

// Normaliza msg.message no lugar: desembrulha a mensagem e a citada,
// pra todo comando enxergar foto/legenda do mesmo jeito.
function contextoDaMensagem(message) {
  const m = desembrulhar(message);
  for (const valor of Object.values(m || {})) {
    if (valor && typeof valor === 'object' && valor.contextInfo) return valor.contextInfo;
  }
  return null;
}

function normalizarMensagem(msg) {
  if (!msg || !msg.message) return msg;
  const direta = desembrulharInfo(msg.message);
  msg.message = direta.mensagem;
  // Preserva a marca: sem ela, a mídia de visualização única
  // desembrulhada pareceria mídia normal pros comandos.
  if (direta.visualizacaoUnica) msg.message.__visualizacaoUnica = true;
  const ctx = contextoDaMensagem(msg.message);
  if (ctx && ctx.quotedMessage) {
    const citada = desembrulharInfo(ctx.quotedMessage);
    ctx.quotedMessage = citada.mensagem;
    if (citada.visualizacaoUnica) ctx.quotedMessage.__visualizacaoUnica = true;
  }
  return msg;
}

// Figurinha de verdade: normal, com som ou Lottie, mesmo dentro
// de mensagem efêmera. Usado pelo contador do $rankativo no
// hook de mensagens (só conta, nunca baixa a mídia).
function ehFigurinha(message) {
  const m = desembrulhar(message);
  return !!(m.stickerMessage || m.audioStickerMessage || m.lottieStickerMessage);
}

function textoDaMensagem(message) {
  const m = desembrulhar(message);
  return (
    m.conversation ||
    m.extendedTextMessage?.text ||
    m.imageMessage?.caption ||
    m.videoMessage?.caption ||
    m.documentMessage?.caption ||
    ''
  );
}

// Mídia direta (legenda com o comando) ou citada (respondendo a mídia).
// tipos: lista de chaves aceitas, ex. ['imageMessage'].
function midiaMarcada(message, tipos) {
  const aceitos = tipos && tipos.length ? tipos : TIPOS;
  const direta = desembrulharInfo(message);
  const m = direta.mensagem;
  for (const chave of aceitos) {
    if (m[chave]) return { [chave]: m[chave], visualizacaoUnica: direta.visualizacaoUnica };
  }
  const ctx = contextoDaMensagem(m);
  const citada = desembrulharInfo(ctx?.quotedMessage);
  const q = citada.mensagem;
  for (const chave of aceitos) {
    if (q[chave]) return { [chave]: q[chave], visualizacaoUnica: citada.visualizacaoUnica };
  }
  return null;
}

async function streamParaBuffer(stream) {
  const partes = [];
  for await (const parte of stream) partes.push(Buffer.from(parte));
  return Buffer.concat(partes);
}

function bufferValido(buf) {
  return buf && buf.length ? Buffer.from(buf) : null;
}

// Igual ao midiaMarcada, mas devolve também a chave da mensagem
// ORIGINAL (citada ou direta). Sem isso, reupload/download da mídia
// respondida usava a chave do comando e o WhatsApp recusava — era
// um dos motivos de $take/$s falharem mesmo com a mídia marcada.
function midiaMarcadaInfo(message, tipos, msg) {
  const aceitos = tipos && tipos.length ? tipos : TIPOS;
  const direta = desembrulharInfo(message);
  const m = direta.mensagem;
  for (const chave of aceitos) {
    if (m[chave]) return { container: { [chave]: m[chave], visualizacaoUnica: direta.visualizacaoUnica }, chaveMensagem: msg?.key || null, citada: false, visualizacaoUnica: direta.visualizacaoUnica };
  }
  const ctx = contextoDaMensagem(m);
  const citadaInfo = desembrulharInfo(ctx?.quotedMessage);
  const q = citadaInfo.mensagem;
  for (const chave of aceitos) {
    if (q[chave]) {
      const chaveMensagem = ctx?.stanzaId ? {
        remoteJid: msg?.key?.remoteJid,
        id: ctx.stanzaId,
        participant: ctx.participant,
        fromMe: !!(ctx.participant && msg?.key?.fromMe &&
          String(ctx.participant).split(':')[0] === String(msg.key.participant || '').split(':')[0]),
      } : (msg?.key || null);
      return { container: { [chave]: q[chave], visualizacaoUnica: citadaInfo.visualizacaoUnica }, chaveMensagem, citada: true, visualizacaoUnica: citadaInfo.visualizacaoUnica };
    }
  }
  return null;
}

function bufferDeMidiaValido(buf, chave) {
  if (!buf || buf.length < 64) return false;
  const h = buf.subarray(0, 16);
  const txt = h.toString('latin1');
  const webp = txt.startsWith('RIFF') && buf.toString('latin1', 8, 12) === 'WEBP';
  const jpg = h[0] === 0xff && h[1] === 0xd8;
  const png = h.subarray(0, 8).equals(Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a]));
  const gif = txt.startsWith('GIF8');
  const mp4 = buf.toString('latin1', 4, 8) === 'ftyp';
  const webm = h.subarray(0,4).equals(Buffer.from([0x1a,0x45,0xdf,0xa3]));
  const ogg = txt.startsWith('OggS');
  const mp3 = txt.startsWith('ID3') || (h[0] === 0xff && (h[1] & 0xe0) === 0xe0);
  const wav = txt.startsWith('RIFF') && buf.toString('latin1', 8, 12) === 'WAVE';
  if (chave === 'stickerMessage') return webp;
  if (chave === 'imageMessage') return jpg || png || webp || gif;
  if (chave === 'videoMessage') return mp4 || webm || gif;
  if (chave === 'audioMessage') return ogg || mp3 || mp4 || wav || webm;
  return !(txt.trimStart().startsWith('<') || txt.trimStart().startsWith('{'));
}

// v2.18.50 VELOCIDADE: cache da midia ja baixada (responder a
// mesma foto com $s/$take de novo nao baixa outra vez) e prazo
// por caminho — antes nenhum caminho tinha timeout e um
// reupload travado segurava o comando por minutos.
const cacheMidia = new Map(); // chave -> { buf, quando, bytes }
let cacheBytes = 0;
const CACHE_MAX_BYTES = 24 * 1024 * 1024;
const CACHE_TTL_MS = 10 * 60 * 1000;
function cacheLer(chaveCache) {
  const e = cacheMidia.get(chaveCache);
  if (!e) return null;
  if (Date.now() - e.quando > CACHE_TTL_MS) { cacheMidia.delete(chaveCache); cacheBytes -= e.bytes; return null; }
  return e.buf;
}
function cacheGuardar(chaveCache, buf) {
  if (!chaveCache || !buf || buf.length > CACHE_MAX_BYTES / 2) return;
  const velho = cacheMidia.get(chaveCache);
  if (velho) cacheBytes -= velho.bytes;
  cacheMidia.set(chaveCache, { buf, quando: Date.now(), bytes: buf.length });
  cacheBytes += buf.length;
  while (cacheBytes > CACHE_MAX_BYTES && cacheMidia.size) {
    const primeira = cacheMidia.keys().next().value;
    cacheBytes -= cacheMidia.get(primeira).bytes;
    cacheMidia.delete(primeira);
  }
}
function comPrazo(promessa, ms, rotulo) {
  let timer;
  return Promise.race([
    Promise.resolve(promessa).finally(() => clearTimeout(timer)),
    new Promise((_, rej) => { timer = setTimeout(() => rej(new Error(rotulo + ' demorou demais (' + Math.round(ms / 1000) + 's)')), ms); }),
  ]);
}

async function baixarMidia(sock, msg, container, opcoes = {}) {
  if (!container || typeof container !== 'object') throw new Error('sem mídia marcada');
  const chave = TIPOS.find((k) => container[k]);
  if (!chave) throw new Error('tipo de mídia não suportado');
  // Visualização única nunca baixa: nem direta, nem citada, nem
  // do cache. Confere a marca do container, a flag na mídia e,
  // por segurança, a mensagem/citada originais.
  if (container.visualizacaoUnica || container[chave]?.viewOnce ||
      (msg && msg.message && (() => {
        const achada = midiaMarcadaInfo(msg.message, [chave], msg);
        return !!(achada && achada.visualizacaoUnica &&
          achada.container[chave] === container[chave]);
      })())) {
    throw erroVisualizacaoUnica();
  }
  const mediaBruta = container[chave] || {};
  const media = { ...mediaBruta };
  if (media.mediaKey && !Buffer.isBuffer(media.mediaKey)) {
    try {
      media.mediaKey = typeof media.mediaKey === 'string'
        ? Buffer.from(media.mediaKey.replace('data:;base64,', ''), 'base64')
        : Buffer.from(media.mediaKey);
    } catch (e) { /* mantem como veio */ }
  }
  const containerNorm = { [chave]: media };
  const tipo = chave.replace(/Message$/, '');
  let ultimoErro = null;
  let chaveMensagem = opcoes.chaveMensagem || null;
  if (!chaveMensagem && msg && msg.message) {
    const achada = midiaMarcadaInfo(msg.message, [chave], msg);
    if (achada && achada.citada) chaveMensagem = achada.chaveMensagem;
  }
  if (!chaveMensagem) chaveMensagem = msg?.key;
  const chaveCache = chaveMensagem && chaveMensagem.id
    ? (chaveMensagem.remoteJid || '') + '|' + chaveMensagem.id + '|' + chave : null;
  const doCache = cacheLer(chaveCache);
  if (doCache) return doCache;
  const aceita = (buf) => bufferDeMidiaValido(buf, chave) ? Buffer.from(buf) : null;
  const entrega = (buf) => { cacheGuardar(chaveCache, buf); return buf; };
  const falhou = (onde, e) => {
    ultimoErro = e;
    console.log('⚠️ baixarMidia ' + chave + ' via ' + onde + ' falhou: ' + (e && e.message || e));
  };
  const logger = { info: () => {}, warn: () => {}, error: () => {}, debug: () => {}, trace: () => {} };

  // 1) Direto (url/directPath + mediaKey): caminho rapido da
  // midia recente, com prazo — travou, cai pro reupload.
  try {
    const { downloadContentFromMessage } = require('baileys');
    if (typeof downloadContentFromMessage === 'function') {
      const stream = await comPrazo(downloadContentFromMessage(media, tipo), 25000, 'download direto');
      const buf = aceita(await comPrazo(streamParaBuffer(stream), 45000, 'download direto'));
      if (buf) return entrega(buf);
      falhou('downloadContentFromMessage', new Error('download vazio ou formato inválido'));
    }
  } catch (e) { falhou('downloadContentFromMessage', e); }

  // 2) downloadMediaMessage exportado, com reupload automatico
  // de midia expirada (ctx PRECISA de logger). Prazo maior
  // porque reupload depende do aparelho de quem mandou.
  try {
    const { downloadMediaMessage } = require('baileys');
    if (typeof downloadMediaMessage === 'function') {
      const buf = aceita(await comPrazo(downloadMediaMessage(
        { key: chaveMensagem, message: containerNorm },
        'buffer',
        {},
        { logger, reuploadRequest: sock && sock.updateMediaMessage ? sock.updateMediaMessage.bind(sock) : undefined }
      ), 60000, 'reupload'));
      if (buf) return entrega(buf);
      falhou('downloadMediaMessage', new Error('download vazio ou formato inválido'));
    }
  } catch (e) { falhou('downloadMediaMessage', e); }

  // 3) Reupload manual da mensagem ORIGINAL e tenta de novo.
  if (sock && typeof sock.updateMediaMessage === 'function') {
    try {
      const renovada = await comPrazo(sock.updateMediaMessage({ key: chaveMensagem, message: containerNorm }), 30000, 'reupload manual');
      const containerNovo = midiaMarcada(renovada?.message || renovada, [chave]) || containerNorm;
      const mediaNova = { ...containerNovo[chave] };
      if (mediaNova.mediaKey && !Buffer.isBuffer(mediaNova.mediaKey)) {
        try { mediaNova.mediaKey = Buffer.from(mediaNova.mediaKey); } catch (e) {}
      }
      const { downloadContentFromMessage } = require('baileys');
      const stream = await comPrazo(downloadContentFromMessage(mediaNova, tipo), 25000, 'download pos-reupload');
      const buf = aceita(await comPrazo(streamParaBuffer(stream), 45000, 'download pos-reupload'));
      if (buf) return entrega(buf);
      falhou('reupload', new Error('download vazio ou formato inválido'));
    } catch (e) { falhou('reupload', e); }
  }

  // 4) Metodo no socket (mocks/versoes futuras).
  if (sock && typeof sock.downloadMediaMessage === 'function') {
    try {
      const buf = aceita(await comPrazo(sock.downloadMediaMessage({ key: chaveMensagem, message: containerNorm }), 30000, 'download do socket'));
      if (buf) return entrega(buf);
      falhou('sock.downloadMediaMessage', new Error('download vazio ou formato inválido'));
    } catch (e) { falhou('sock.downloadMediaMessage', e); }
  }
  throw ultimoErro || new Error('não consegui baixar a mídia');
}

module.exports = { desembrulhar, desembrulharInfo, ehVisualizacaoUnica, MSG_VISUALIZACAO_UNICA, erroVisualizacaoUnica, normalizarMensagem, ehFigurinha, textoDaMensagem, midiaMarcada, midiaMarcadaInfo, contextoDaMensagem, baixarMidia };
