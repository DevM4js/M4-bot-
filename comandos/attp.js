// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $attp <texto>: figurinha animada de texto piscando colorido.
// Quadros gerados no próprio bot (sem site externo: o dummyimage
// caía e o comando morria junto).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const execFileAsync = promisify(execFile);
const { makeSticker, temFfmpeg } = require('../utils/sticker');
const { tela } = require('../utils/futebol');
const CORES = [[[37,211,102],[255,255,255]],[[255,46,136],[255,255,255]],[[0,153,255],[255,255,255]],[[255,204,0],[0,0,0]],[[138,43,226],[255,255,255]],[[255,85,0],[255,255,255]]];
function quadro(texto, fundo, frente) {
  const t = tela(512, 512);
  t.ret(0, 0, 512, 512, fundo);
  const palavras = texto.toUpperCase().split(/\s+/).filter(Boolean);
  const linhas = [];
  let atual = '';
  for (const p of palavras) {
    if ((atual + ' ' + p).trim().length > 10 && atual) { linhas.push(atual); atual = p; }
    else atual = (atual + ' ' + p).trim();
  }
  if (atual) linhas.push(atual);
  const maior = Math.max(...linhas.map(l => l.length), 1);
  const escala = Math.max(4, Math.min(11, Math.floor(470 / (maior * 6))));
  const alturaLinha = escala * 9;
  let y = Math.round((512 - linhas.length * alturaLinha) / 2);
  for (const linha of linhas.slice(0, 5)) { t.textoCentro(linha, y, escala, frente); y += alturaLinha; }
  return t.png();
}
module.exports = { name: 'attp', aliases: ['figtextoanimado','textopiscando'], description: 'Figurinha animada de texto colorido: $attp <texto>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const txt = args.join(' ').trim().slice(0, 40);
  if (!txt) { await responder(sock, jid, msg, '🎨 *ATTP — figurinha animada de texto*\n━━━━━━━━━━━━━━━\nUse: $attp <texto>\nEx: $attp BOM DIA'); return; }
  await responder(sock, jid, msg, vida.esperaFigurinha());
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4attp-'));
  try {
    CORES.forEach(([fundo, frente], i) => fs.writeFileSync(path.join(dir, 'f' + i + '.png'), quadro(txt, fundo, frente)));
    let buf = null;
    if (await temFfmpeg()) {
      // Direto pra WebP animado (v2.18.50): antes gerava GIF e
      // o makeSticker convertia de novo — duas conversoes.
      const webp = path.join(dir, 'attp.webp');
      await execFileAsync('ffmpeg', ['-y','-framerate','3','-i',path.join(dir,'f%d.png'),'-vf','scale=512:512,format=rgba','-c:v','libwebp_anim','-lossless','0','-q:v','80','-compression_level','1','-loop','0',webp], { timeout: 30000 });
      buf = fs.readFileSync(webp);
    } else buf = fs.readFileSync(path.join(dir, 'f0.png'));
    const ok = await makeSticker(sock, jid, buf, msg);
    if (!ok) throw new Error('sticker');
  } catch (e) {
    console.log('❌ $attp: ' + (e && e.message || e));
    await responder(sock, jid, msg, vida.erro('criar a figurinha animada agora. Tenta de novo daqui a pouco.'));
  } finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
 } };
