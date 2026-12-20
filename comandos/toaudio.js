// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $toaudio: responde um video/audio e recebe o audio em MP3.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const execFileAsync = promisify(execFile);
const { midiaMarcada, baixarMidia, MSG_VISUALIZACAO_UNICA } = require('../utils/midia');
const { temFfmpeg } = require('../utils/sticker');
const { probeBuffer } = require('../utils/video');
module.exports = { name: 'toaudio', aliases: ['videoaudio','extrairaudio','mp3dovideo'], description: 'Video marcado vira audio MP3: responda o video com $toaudio',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const container = midiaMarcada(msg.message, ['videoMessage','audioMessage','documentMessage']);
  if (container && container.visualizacaoUnica) { await responder(sock, jid, msg, MSG_VISUALIZACAO_UNICA); return; }
  if (!container) { await responder(sock, jid, msg, '🎵 *TOAUDIO*\n━━━━━━━━━━━━━━━\nResponde um *vídeo* com $toaudio que eu extraio o áudio dele em MP3! 🎧'); return; }
  await responder(sock, jid, msg, vida.espera('seu áudio'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4toaudio-'));
  try {
    const buf = await baixarMidia(sock, msg, container);
    if (!(await temFfmpeg())) throw new Error('sem ffmpeg');
    const entrada = path.join(dir, 'in.bin');
    const saida = path.join(dir, 'out.mp3');
    fs.writeFileSync(entrada, buf);
    await execFileAsync('ffmpeg', ['-y','-i',entrada,'-vn','-codec:a','libmp3lame','-q:a','2',saida], { timeout: 60000 });
    const mp3 = fs.readFileSync(saida);
    const info = await probeBuffer(mp3).catch(() => null);
    await sock.sendMessage(jid, { audio: mp3, mimetype: 'audio/mpeg', fileName: 'm4bot-audio.mp3', seconds: Math.max(1, Math.round((info && info.duracao) || 1)) }, { quoted: msg });
  } catch (e) {
    await responder(sock, jid, msg, vida.erro('extrair o áudio desse vídeo. Confere se ele tem som e tenta de novo.'));
  } finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
 } };
