// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Frente 5 (meta 2K): consultas com API gratuita verificada, IA e mídia/ferramentas.
const { responder } = require('../utils/header');
const apis = require('../utils/apis');
const CFG = {};
async function getJson(url, ms) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms || 10000);
  try {
    const r = await fetch(url, { signal: ctrl.signal, headers: { 'User-Agent': 'M4BOT/2.18', Accept: 'application/json' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}
async function getText(url, ms) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms || 10000);
  try {
    const r = await fetch(url, { signal: ctrl.signal, headers: { 'User-Agent': 'M4BOT/2.18', Accept: 'application/json,text/plain,*/*' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.text();
  } finally { clearTimeout(t); }
}
function fmt(n, casas) {
  const v = Number(n);
  if (!isFinite(v)) return '—';
  return v.toLocaleString('pt-BR', { minimumFractionDigits: casas || 0, maximumFractionDigits: casas == null ? 2 : casas });
}
function slug(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
async function erro(sock, msg, texto) {
  await responder(sock, msg.key.remoteJid, msg, texto);
}
async function foto(sock, msg, url, texto) {
  if (url) {
    try { await sock.sendMessage(msg.key.remoteJid, { image: { url }, caption: texto }, { quoted: msg }); return; } catch (e) {}
  }
  await responder(sock, msg.key.remoteJid, msg, texto);
}
async function geocodificar(cidade) {
  const d = await getJson('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(cidade) + '&count=1&language=pt&format=json', 9000);
  const r = d && d.results && d.results[0];
  if (!r) throw new Error('cidade nao encontrada');
  return r;
}
function limparHtml(s) {
  return String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
function parseRss(xml, limite) {
  const itens = [];
  const blocos = String(xml || '').match(/<item[\s>][\s\S]*?<\/item>/g) || [];
  for (const b of blocos.slice(0, limite || 5)) {
    const titulo = limparHtml((b.match(/<title>([\s\S]*?)<\/title>/) || [])[1]);
    const link = limparHtml((b.match(/<link>([\s\S]*?)<\/link>/) || [])[1]);
    if (titulo) itens.push({ titulo, link });
  }
  return itens;
}
async function perguntarIA(prompt) {
  const base = (apis.get('ia') || 'https://text.pollinations.ai').replace(/\/+$/, '');
  try {
    const txt = (await getText(base + '/' + encodeURIComponent(prompt) + '?model=openai', 12000)).trim();
    if (txt && txt.length > 2 && !txt.startsWith('{') && !txt.startsWith('Free limit')) return txt.slice(0, 3000);
  } catch (e) {}
  try {
    const txt = (await getText('https://gen.pollinations.ai/text/' + encodeURIComponent(prompt), 10000)).trim();
    if (txt && txt.length > 2 && !txt.startsWith('{') && !txt.startsWith('Free limit')) return txt.slice(0, 3000);
  } catch (e) {}
  return null;
}
const run = async function runImagemTema(sock, msg, args) {
  const q = args.join(' ').trim();
  if (!q) { await responder(sock, msg.key.remoteJid, msg, '🖼️ *IMAGEM POR TEMA*\n━━━━━━━━━━━━━━━\nUse: $imagemtema <tema>\nEx: $imagemtema rio de janeiro'); return; }
  try {
    const url = 'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=' + encodeURIComponent(q) + '&gsrnamespace=6&prop=imageinfo&iiprop=url&iiurlwidth=900&format=json&gsrlimit=8';
    const d = await getJson(url, 12000);
    const paginas = d.query && d.query.pages ? Object.values(d.query.pages) : [];
    const comFoto = paginas.filter((p) => p.imageinfo && p.imageinfo[0] && /\.(jpe?g|png)$/i.test(p.title));
    if (!comFoto.length) throw new Error('vazio');
    const escolhida = comFoto[Math.floor(Math.random() * comFoto.length)];
    const info = escolhida.imageinfo[0];
    await foto(sock, msg, info.thumburl || info.url, '🖼️ *' + escolhida.title.replace(/^File:/, '').replace(/\.(jpe?g|png)$/i, '').replace(/_/g, ' ') + '*\nFonte: Wikimedia Commons (imagem livre).');
  } catch (e) {
    try {
      const d = await getJson('https://pt.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=' + encodeURIComponent(q) + '&gsrnamespace=0&prop=pageimages&piprop=original&format=json&gsrlimit=6', 10000);
      const paginas = d.query && d.query.pages ? Object.values(d.query.pages).filter((p) => p.original && p.original.source) : [];
      if (!paginas.length) throw new Error('vazio');
      const escolhida = paginas[0];
      await foto(sock, msg, escolhida.original.source, '🖼️ *' + escolhida.title + '*\nFonte: Wikipédia/Wikimedia (imagem livre).');
    } catch (e2) { await erro(sock, msg, '🖼️ Não achei imagem livre pra "' + q + '" agora (a fonte às vezes fica ocupada). Tenta de novo ou outro tema.'); }
  }
};
module.exports = { name: "imagemtema", aliases: [], description: "Foto livre por tema (Wikimedia): $imagemtema <tema>", run };
