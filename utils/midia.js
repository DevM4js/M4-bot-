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
function normalizarMensagem(msg) {
  if (!msg || !msg.message) return msg;
  msg.message = desembrulhar(msg.message);
  const ctx =
    msg.message.extendedTextMessage?.contextInfo ||
    msg.message.imageMessage?.contextInfo ||
    msg.message.videoMessage?.contextInfo ||
    msg.message.documentMessage?.contextInfo;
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
  const ctx =
    m.extendedTextMessage?.contextInfo ||
    m.imageMessage?.contextInfo ||
    m.videoMessage?.contextInfo ||
    m.documentMessage?.contextInfo;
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

async function baixarMidia(sock, msg, container) {
  if (!container || typeof container !== 'object') throw new Error('sem mídia marcada');
  const chave = TIPOS.find((k) => container[k]);
  if (!chave) throw new Error('tipo de mídia não suportado');
  const media = container[chave];
  const tipo = chave.replace(/Message$/, '');
  let ultimoErro = null;

  if (sock && typeof sock.downloadMediaMessage === 'function') {
    try {
      const buf = bufferValido(await sock.downloadMediaMessage({ key: msg?.key, message: container }));
      if (buf) return buf;
      ultimoErro = new Error('download vazio');
    } catch (e) { ultimoErro = e; }
  }

  try {
    const { downloadContentFromMessage } = require('baileys');
    if (typeof downloadContentFromMessage === 'function') {
      const stream = await downloadContentFromMessage(media, tipo);
      const buf = bufferValido(await streamParaBuffer(stream));
      if (buf) return buf;
      ultimoErro = new Error('download vazio');
    }
  } catch (e) { ultimoErro = e; }

  // Mídia expirada no servidor do WhatsApp: pede reupload da
  // mensagem original e tenta baixar de novo com a mídia renovada.
  if (sock && typeof sock.updateMediaMessage === 'function') {
    try {
      const renovada = await sock.updateMediaMessage({ key: msg?.key, message: container });
      const containerNovo = midiaMarcada(renovada?.message || renovada, [chave]) || container;
      const { downloadContentFromMessage } = require('baileys');
      const stream = await downloadContentFromMessage(containerNovo[chave], tipo);
      const buf = bufferValido(await streamParaBuffer(stream));
      if (buf) return buf;
    } catch (e) { ultimoErro = e; }
  }

  try {
    const { downloadMediaMessage } = require('baileys');
    if (typeof downloadMediaMessage === 'function') {
      const buf = bufferValido(await downloadMediaMessage(
        { key: msg?.key, message: container },
        'buffer',
        {},
        { reuploadRequest: sock?.updateMediaMessage }
      ));
      if (buf) return buf;
      ultimoErro = new Error('download vazio');
    }
  } catch (e) { ultimoErro = e; }

  throw ultimoErro || new Error('não consegui baixar a mídia');
}

module.exports = { desembrulhar, normalizarMensagem, ehFigurinha, textoDaMensagem, midiaMarcada, baixarMidia };
