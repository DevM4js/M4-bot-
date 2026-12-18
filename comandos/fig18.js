// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Figurinha +18 pesada e variada: banco grande de fontes
// (RedGifs animado por dezenas de termos, waifu.pics e nekos.life
// em várias categorias), sorteio sem repetir as últimas enviadas
// e figurinha sempre validada (512x512, bio nome + M4 BOT).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const {
  fotos18Candidatas, baixarFoto18, redgifsSearch, baixarVideo,
  destinoPV, responderPV, avisarFalhaPV, registrarHistorico18,
  jaEnviado18, embaralhar, hashCurto, TERMOS_FOTO_18,
} = require('../utils/nsfw');
const { criarFigurinhaBuffer, validarFigurinha } = require('../utils/sticker');
const { travaVip18 } = require('../utils/grupo');

const TERMOS_ANIMADOS = [
  ...TERMOS_FOTO_18,
  'hardcore', 'rough sex', 'cowgirl', 'reverse cowgirl', 'spooning',
  'standing sex', 'shower sex', 'public sex', 'car sex', 'kitchen sex',
  'office sex', 'casting', 'pov blowjob', 'pov sex', 'close up pussy',
  'fingering', 'toy play', 'vibrator', 'dildo', 'sucking tits',
  'titfuck', 'handjob', 'footjob', 'rimming', 'face sitting',
];

async function tentarAnimada(msg) {
  const termos = embaralhar(TERMOS_ANIMADOS).slice(0, 3);
  const pool = [];
  for (const termo of termos) {
    try { pool.push(...await redgifsSearch(termo, 40)); } catch (e) {}
    if (pool.length >= 40) break;
  }
  const candidatos = embaralhar(pool)
    .filter(g => (g.sd || g.gif) && !jaEnviado18('fig18', g.id || g.pagina))
    .slice(0, 6);
  for (const g of candidatos) {
    const bruto = await baixarVideo(g.sd || g.gif).catch(() => null);
    if (!bruto) continue;
    const webp = await criarFigurinhaBuffer(bruto, msg, null, {
      animado: true, maxSegundos: 5,
    }).catch(() => null);
    if (!webp) continue;
    const v = validarFigurinha(webp, { animado: true, exigirExif: true });
    if (v.ok) return { webp, id: g.id || g.pagina, animada: true };
  }
  return null;
}

async function tentarEstatica(msg) {
  const candidatas = await fotos18Candidatas('blowjob', 14, 'fig18');
  for (const foto of candidatas) {
    const img = await baixarFoto18(foto.url);
    if (!img) continue;
    const webp = await criarFigurinhaBuffer(img, msg, null, { animado: false }).catch(() => null);
    if (!webp) continue;
    const v = validarFigurinha(webp, { animado: false, exigirExif: true });
    if (v.ok) return { webp, id: foto.url, animada: false };
  }
  return null;
}

module.exports = {
  name: 'fig18',
  aliases: ['sticker18', 'figurinha18'],
  description: '+18 Figurinha adulta animada/estática variada',
  async run(sock, msg) {
    if (await travaVip18(sock, msg, 'fig18')) return;
    const d = await destinoPV(sock, msg);
    await responder(sock, msg.key.remoteJid, msg, vida.esperaFigurinha());

    // Mistura animada pesada e estática pra nunca cair na mesma.
    const ordem = Math.random() < 0.65
      ? [tentarAnimada, tentarEstatica]
      : [tentarEstatica, tentarAnimada];
    let pronta = null;
    for (const tentar of ordem) {
      pronta = await tentar(msg).catch((e) => {
        console.log('⚠️ $fig18: fonte falhou (' + (e && e.message || e) + '), tentando a próxima.');
        return null;
      });
      if (pronta) break;
    }

    if (pronta && d.pv) {
      try {
        await sock.sendMessage(d.pv, { sticker: pronta.webp }, d.grupo ? {} : { quoted: msg });
        registrarHistorico18('fig18', pronta.id);
        registrarHistorico18('fig18', hashCurto(pronta.webp));
        await responderPV(sock, msg,
          '🔞 *Figurinha +18 criada!* ' + (pronta.animada ? 'Animada 🔥' : '📸') +
          '\nSó para maiores de 18 anos. Quer outra? Manda $fig18 de novo, vem diferente.', d);
        if (d.grupo) await responder(sock, msg.key.remoteJid, msg, d.aviso);
        return;
      } catch (e) {
        console.log('❌ $fig18: falha ao entregar a figurinha: ' + (e && e.message || e));
        if (d.grupo) { await avisarFalhaPV(sock, msg, d); return; }
      }
    }
    await responder(sock, msg.key.remoteJid, msg,
      '🔞 *+18*\n\n' + vida.erro('não consegui criar a figurinha agora') + '\nTenta de novo daqui a pouco!');
  },
};
