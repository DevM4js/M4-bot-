// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $memegen texto de cima | texto de baixo: foto marcada vira meme.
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
function fonte() {
  const candidatas = [
    '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
    '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
    '/data/data/com.termux/files/usr/share/fonts/TTF/DejaVuSans-Bold.ttf',
    '/data/data/com.termux/files/usr/share/fonts/TTF/DejaVuSans.ttf',
    '/data/data/com.termux/files/usr/share/fonts/NotoSans-Bold.ttf',
  ];
  return candidatas.find((f) => { try { return fs.existsSync(f); } catch (e) { return false; } }) || null;
}
function escapar(t) {
  return String(t || '').toUpperCase().slice(0, 60).replace(/\\/g, '\\\\').replace(/:/g, '\\:').replace(/'/g, "\\'").replace(/%/g, '\\%');
}
module.exports = { name: 'memegen', aliases: ['gerarmeme','criarmeme','memefoto'], description: 'Foto marcada vira meme: $memegen cima | baixo',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const texto = args.join(' ').trim();
  const container = midiaMarcada(msg.message, ['imageMessage','stickerMessage']);
  if (container && container.visualizacaoUnica) { await responder(sock, jid, msg, MSG_VISUALIZACAO_UNICA); return; }
  if (!container || !texto) { await responder(sock, jid, msg, '😂 *MEMEGEN*\n━━━━━━━━━━━━━━━\nResponde uma *foto* com:\n$memegen texto de cima | texto de baixo\n\nEx: $memegen QUANDO O BOT | FUNCIONA DE PRIMEIRA'); return; }
  const partes = texto.split('|').map((s) => s.trim());
  const cima = partes[0] || '';
  const baixo = partes[1] || '';
  await responder(sock, jid, msg, vida.espera('seu meme'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4meme-'));
  try {
    const buf = await baixarMidia(sock, msg, container);
    const f = fonte();
    if (!f || !(await temFfmpeg())) {
      await sock.sendMessage(jid, { image: buf, caption: '😂 ' + [cima, baixo].filter(Boolean).join('\n') }, { quoted: msg });
      return;
    }
    const entrada = path.join(dir, 'in.img');
    const saida = path.join(dir, 'out.jpg');
    fs.writeFileSync(entrada, buf);
    const filtros = ['scale=800:-2'];
    if (cima) filtros.push(`drawtext=fontfile=${f}:text='${escapar(cima)}':fontsize=44:fontcolor=white:borderw=3:bordercolor=black:x=(w-text_w)/2:y=16`);
    if (baixo) filtros.push(`drawtext=fontfile=${f}:text='${escapar(baixo)}':fontsize=44:fontcolor=white:borderw=3:bordercolor=black:x=(w-text_w)/2:y=h-text_h-16`);
    await execFileAsync('ffmpeg', ['-y','-i',entrada,'-vf',filtros.join(','),'-q:v','3',saida], { timeout: 60000 });
    await sock.sendMessage(jid, { image: fs.readFileSync(saida), caption: '😂 Meme feito pelo M4 BOT!' }, { quoted: msg });
  } catch (e) {
    await responder(sock, jid, msg, vida.erro('criar o meme agora. Tenta com outra foto.'));
  } finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
 } };
