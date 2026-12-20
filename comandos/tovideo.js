// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $tovideo: responde uma figurinha e recebe ela em video MP4.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const execFileAsync = promisify(execFile);
const { midiaMarcada, baixarMidia, MSG_VISUALIZACAO_UNICA } = require('../utils/midia');
const { temFfmpeg, detectarTipo } = require('../utils/sticker');
const { normalizarVideoWhatsappInfo } = require('../utils/video');
module.exports = { name: 'tovideo', aliases: ['figvideo','stickervideo','figurinhavideo'], description: 'Figurinha marcada vira video: responda a figurinha com $tovideo',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const container = midiaMarcada(msg.message, ['stickerMessage','imageMessage']);
  if (container && container.visualizacaoUnica) { await responder(sock, jid, msg, MSG_VISUALIZACAO_UNICA); return; }
  if (!container) { await responder(sock, jid, msg, '🎬 *TOVIDEO*\n━━━━━━━━━━━━━━━\nResponde uma *figurinha* com $tovideo que eu transformo ela em vídeo! 🍿'); return; }
  await responder(sock, jid, msg, vida.espera('seu vídeo'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4tovideo-'));
  try {
    const buf = await baixarMidia(sock, msg, container);
    if (!(await temFfmpeg())) throw new Error('sem ffmpeg');
    const tipo = detectarTipo(buf);
    const entrada = path.join(dir, 'in.' + (tipo.ext === 'bin' ? 'webp' : tipo.ext));
    const saida = path.join(dir, 'out.mp4');
    fs.writeFileSync(entrada, buf);
    const argsF = tipo.animado
      ? ['-y','-i',entrada,'-vf','scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2,fps=20,format=yuv420p','-c:v','libx264','-an',saida]
      : ['-y','-loop','1','-i',entrada,'-t','3','-vf','scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2,fps=20,format=yuv420p','-c:v','libx264','-an',saida];
    await execFileAsync('ffmpeg', argsF, { timeout: 60000 });
    let mp4 = fs.readFileSync(saida);
    const norm = await normalizarVideoWhatsappInfo(mp4).catch(() => null);
    if (norm && norm.buf) mp4 = norm.buf;
    await sock.sendMessage(jid, { video: mp4, mimetype: 'video/mp4', gifPlayback: true, caption: '🎬 Figurinha virada vídeo pelo M4 BOT!' }, { quoted: msg });
  } catch (e) {
    await responder(sock, jid, msg, vida.erro('transformar essa figurinha em vídeo agora.'));
  } finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
 } };
