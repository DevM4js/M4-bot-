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
const run = async function runIsbnInfo(sock, msg, args) {
  const isbn = (args[0] || '').replace(/[^0-9Xx]/g, '');
  if (isbn.length < 10) { await responder(sock, msg.key.remoteJid, msg, '🔢 *LIVRO PELO ISBN*\n━━━━━━━━━━━━━━━\nUse: $isbninfo <isbn>\nEx: $isbninfo 9788535902778'); return; }
  try {
    const d = await getJson('https://brasilapi.com.br/api/isbn/v1/' + isbn, 10000);
    if (!d || !d.title) throw new Error('vazio');
    await foto(sock, msg, d.cover_url, '📚 *' + d.title + '*\n━━━━━━━━━━━━━━━\n' + ((d.authors || []).length ? '✍️ ' + d.authors.join(', ') + '\n' : '') + (d.publisher ? '🏢 Editora: ' + d.publisher + '\n' : '') + (d.year ? '📅 Ano: ' + d.year + '\n' : '') + (d.page_count ? '📄 Páginas: ' + d.page_count + '\n' : '') + 'ISBN: ' + d.isbn + '\nFonte: BrasilAPI.');
  } catch (e) {
    try {
      const d = await getJson('https://openlibrary.org/isbn/' + isbn + '.json', 10000);
      if (!d || !d.title) throw new Error('vazio');
      await responder(sock, msg.key.remoteJid, msg, '📚 *' + d.title + '*\n━━━━━━━━━━━━━━━\n' + (d.publish_date ? '📅 ' + d.publish_date + '\n' : '') + (d.number_of_pages ? '📄 Páginas: ' + d.number_of_pages + '\n' : '') + 'ISBN: ' + isbn + '\nFonte: Open Library.');
    } catch (e2) { await erro(sock, msg, '🔢 ISBN "' + isbn + '" não encontrado nas bases. Confere os números.'); }
  }
};
module.exports = { name: "isbninfo", aliases: [], description: "Livro pelo código ISBN: $isbninfo <isbn>", run };
