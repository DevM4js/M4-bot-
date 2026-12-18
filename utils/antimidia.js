// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Anti-mídia e anti-palavra de grupo, com bloqueio de verdade:
// - $antifigurinha/$antiaudio/$antifoto/$antivideo on: quem não é
//   ADM e manda esse tipo de mídia tem a mensagem apagada + aviso.
// - $antipalavra: palavra proibida na mensagem apaga + aviso
//   (antes a lista só ficava salva e nada era bloqueado).
// ADM do grupo e dono do bot são isentos. Se o bot não for ADM,
// ele não consegue apagar: só manda o aviso (1 por pessoa/min).
const db = require('./db');
const grupo = require('./grupo');
const { desembrulhar } = require('./midia');

const TIPOS = {
  figurinha: { rotulo: 'figurinha', emoji: '🎨' },
  audio: { rotulo: 'áudio', emoji: '🎤' },
  foto: { rotulo: 'foto', emoji: '📷' },
  video: { rotulo: 'vídeo', emoji: '🎬' },
};
const avisos = new Map();

function config(jid) {
  const d = db.read('antimidia.json', {});
  return (d && d[jid]) || {};
}
function ligado(jid, tipo) {
  return !!config(jid)[tipo];
}
function definir(jid, tipo, on) {
  const d = db.read('antimidia.json', {});
  if (!d[jid]) d[jid] = {};
  if (on) d[jid][tipo] = true; else delete d[jid][tipo];
  if (!Object.keys(d[jid]).length) delete d[jid];
  db.write('antimidia.json', d);
}
function tipoDaMensagem(msg) {
  const m = desembrulhar(msg && msg.message);
  if (m.stickerMessage || m.audioStickerMessage || m.lottieStickerMessage) return 'figurinha';
  if (m.audioMessage) return 'audio';
  if (m.imageMessage) return 'foto';
  if (m.videoMessage) return 'video';
  return null;
}
function palavraProibida(jid, body) {
  const d = db.read('antipalavra.json', {});
  const cfg = d && d[jid];
  if (!cfg || !cfg.on || !Array.isArray(cfg.palavras) || !cfg.palavras.length) return null;
  const texto = String(body || '').toLowerCase();
  if (!texto) return null;
  return cfg.palavras.find((p) => p && texto.includes(String(p).toLowerCase())) || null;
}
function podeAvisar(chave) {
  const agora = Date.now();
  if (agora - (avisos.get(chave) || 0) < 60000) return false;
  avisos.set(chave, agora);
  return true;
}
// Roda em toda mensagem de grupo (hook do index.js).
// Devolve true se agiu (apagou/avisou): a mensagem não vira comando.
async function processar(sock, msg, body) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us') || msg.key.fromMe) return false;
  const tipo = tipoDaMensagem(msg);
  const antiMidia = tipo && ligado(jid, tipo) ? tipo : null;
  const palavra = antiMidia ? null : palavraProibida(jid, body);
  if (!antiMidia && !palavra) return false;
  if (grupo.ehDono(msg, sock)) return false;
  const sender = msg.key.participant || jid;
  if (await grupo.ehAdmin(sock, jid, sender)) return false;
  const botAdmin = await grupo.botEhAdmin(sock, jid);
  let apagou = false;
  if (botAdmin) {
    try { await sock.sendMessage(jid, { delete: msg.key }); apagou = true; } catch (e) {}
  }
  const num = grupo.digitos(sender);
  const motivo = antiMidia
    ? `${TIPOS[antiMidia].emoji} @${num}, ${TIPOS[antiMidia].rotulo} proibido aqui!${apagou ? ' Apaguei sua mensagem.' : ''}`
    : `🚫 @${num}, essa palavra é proibida aqui!${apagou ? ' Apaguei sua mensagem.' : ''}`;
  if (podeAvisar(jid + ':' + sender + ':' + (antiMidia || 'palavra'))) {
    const extra = botAdmin ? '' : '\n⚠️ Preciso ser ADM do grupo pra apagar a mensagem.';
    try { await sock.sendMessage(jid, { text: motivo + extra, mentions: [sender] }); } catch (e) {}
  }
  return true;
}
module.exports = { TIPOS, ligado, definir, tipoDaMensagem, palavraProibida, processar };
