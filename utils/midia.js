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
// Também desembrulha mensagem efêmera/visualização única, senão o
// comando na legenda e a mídia marcada somem dentro do embrulho.

const TIPOS = ['imageMessage', 'videoMessage', 'stickerMessage', 'audioMessage', 'documentMessage'];

function desembrulhar(message) {
  let m = message;
  for (let i = 0; i < 6 && m && typeof m === 'object'; i++) {
    const embrulho =
      m.ephemeralMessage?.message ||
      m.viewOnceMessage?.message ||
      m.viewOnceMessageV2?.message ||
      m.viewOnceMessageV2Extension?.message ||
      m.documentWithCaptionMessage?.message ||
      m.deviceSentMessage?.message ||
      m.editedMessage?.message?.protocolMessage?.editedMessage;
    if (!embrulho) break;
    m = embrulho;
  }
  return m || {};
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
  msg.message = desembrulhar(msg.message);
  const ctx = contextoDaMensagem(msg.message);
  if (ctx && ctx.quotedMessage) ctx.quotedMessage = desembrulhar(ctx.quotedMessage);
  return msg;
}

// Figurinha de verdade: normal, com som ou Lottie, mesmo dentro
// de mensagem efêmera/visualização única. Usado pelo contador do
// $rankativo no hook de mensagens.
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
  const m = desembrulhar(message);
  for (const chave of aceitos) {
    if (m[chave]) return { [chave]: m[chave] };
  }
  const ctx = contextoDaMensagem(m);
  const q = desembrulhar(ctx?.quotedMessage);
  for (const chave of aceitos) {
    if (q[chave]) return { [chave]: q[chave] };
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
  const m = desembrulhar(message);
  for (const chave of aceitos) {
    if (m[chave]) return { container: { [chave]: m[chave] }, chaveMensagem: msg?.key || null, citada: false };
  }
  const ctx = contextoDaMensagem(m);
  const q = desembrulhar(ctx?.quotedMessage);
  for (const chave of aceitos) {
    if (q[chave]) {
      const chaveMensagem = ctx?.stanzaId ? {
        remoteJid: msg?.key?.remoteJid,
        id: ctx.stanzaId,
        participant: ctx.participant,
        fromMe: !!(ctx.participant && msg?.key?.fromMe &&
          String(ctx.participant).split(':')[0] === String(msg.key.participant || '').split(':')[0]),
      } : (msg?.key || null);
      return { container: { [chave]: q[chave] }, chaveMensagem, citada: true };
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

async function baixarMidia(sock, msg, container, opcoes = {}) {
  if (!container || typeof container !== 'object') throw new Error('sem mídia marcada');
  const chave = TIPOS.find((k) => container[k]);
  if (!chave) throw new Error('tipo de mídia não suportado');
  const mediaBruta = container[chave] || {};
  // Normaliza os campos que o Baileys espera: mediaKey pode vir
  // como Uint8Array/base64 do proto, url/directPath como texto.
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
  // Chave da mensagem ORIGINAL: quem chamou pode passar; se nao
  // passou, descobre da midia citada (stanzaId) — usar a chave do
  // comando no reupload fazia o WhatsApp recusar a midia respondida.
  let chaveMensagem = opcoes.chaveMensagem || null;
  if (!chaveMensagem && msg && msg.message) {
    const achada = midiaMarcadaInfo(msg.message, [chave], msg);
    if (achada && achada.citada) chaveMensagem = achada.chaveMensagem;
  }
  if (!chaveMensagem) chaveMensagem = msg?.key;
  const aceita = (buf) => bufferDeMidiaValido(buf, chave) ? Buffer.from(buf) : null;
  const falhou = (onde, e) => {
    ultimoErro = e;
    console.log('⚠️ baixarMidia ' + chave + ' via ' + onde + ' falhou: ' + (e && e.message || e));
  };
  const logger = { info: () => {}, warn: () => {}, error: () => {}, debug: () => {}, trace: () => {} };

  // 1) downloadMediaMessage exportado: caminho completo do Baileys,
  // com reupload automatico de midia expirada. O ctx PRECISA de
  // logger: sem ele, o reupload quebrava com "cannot read info"
  // justo na midia antiga/respondida (bug ao vivo do $s).
  try {
    const { downloadMediaMessage } = require('baileys');
    if (typeof downloadMediaMessage === 'function') {
      const buf = aceita(await downloadMediaMessage(
        { key: chaveMensagem, message: containerNorm },
        'buffer',
        {},
        { logger, reuploadRequest: sock && sock.updateMediaMessage ? sock.updateMediaMessage.bind(sock) : undefined }
      ));
      if (buf) return buf;
      falhou('downloadMediaMessage', new Error('download vazio ou formato inválido'));
    }
  } catch (e) { falhou('downloadMediaMessage', e); }

  // 2) downloadContentFromMessage direto (url/directPath + mediaKey).
  try {
    const { downloadContentFromMessage } = require('baileys');
    if (typeof downloadContentFromMessage === 'function') {
      const stream = await downloadContentFromMessage(media, tipo);
      const buf = aceita(await streamParaBuffer(stream));
      if (buf) return buf;
      falhou('downloadContentFromMessage', new Error('download vazio ou formato inválido'));
    }
  } catch (e) { falhou('downloadContentFromMessage', e); }

  // 3) Reupload manual da mensagem ORIGINAL e tenta de novo.
  if (sock && typeof sock.updateMediaMessage === 'function') {
    try {
      const renovada = await sock.updateMediaMessage({ key: chaveMensagem, message: containerNorm });
      const containerNovo = midiaMarcada(renovada?.message || renovada, [chave]) || containerNorm;
      const mediaNova = { ...containerNovo[chave] };
      if (mediaNova.mediaKey && !Buffer.isBuffer(mediaNova.mediaKey)) {
        try { mediaNova.mediaKey = Buffer.from(mediaNova.mediaKey); } catch (e) {}
      }
      const { downloadContentFromMessage } = require('baileys');
      const stream = await downloadContentFromMessage(mediaNova, tipo);
      const buf = aceita(await streamParaBuffer(stream));
      if (buf) return buf;
      falhou('reupload', new Error('download vazio ou formato inválido'));
    } catch (e) { falhou('reupload', e); }
  }

  // 4) Metodo no socket (mocks/versoes futuras).
  if (sock && typeof sock.downloadMediaMessage === 'function') {
    try {
      const buf = aceita(await sock.downloadMediaMessage({ key: chaveMensagem, message: containerNorm }));
      if (buf) return buf;
      falhou('sock.downloadMediaMessage', new Error('download vazio ou formato inválido'));
    } catch (e) { falhou('sock.downloadMediaMessage', e); }
  }
  throw ultimoErro || new Error('não consegui baixar a mídia');
}

module.exports = { desembrulhar, normalizarMensagem, ehFigurinha, textoDaMensagem, midiaMarcada, midiaMarcadaInfo, contextoDaMensagem, baixarMidia };
