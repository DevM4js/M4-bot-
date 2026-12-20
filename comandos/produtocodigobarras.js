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
const run = async function runProdutoCodigoBarras(sock, msg, args) {
  const codigo = (args[0] || '').replace(/[^0-9]/g, '');
  if (codigo.length < 8) { await responder(sock, msg.key.remoteJid, msg, '🛒 *PRODUTO PELO CÓDIGO DE BARRAS*\n━━━━━━━━━━━━━━━\nUse: $produtocodigobarras <código>\nEx: $produtocodigobarras 3017620422003 (Nutella)'); return; }
  try {
    const d = await getJson('https://world.openfoodfacts.org/api/v2/product/' + codigo + '.json?fields=product_name,brands,nutriments,nutriscore_grade,image_front_url,quantity', 12000);
    const p = d.product;
    if (!p || !p.product_name) throw new Error('vazio');
    const n = p.nutriments || {};
    const linha = (rotulo, valor, unidade) => valor != null ? rotulo + ': ' + fmt(valor, 1) + unidade + '\n' : '';
    await foto(sock, msg, p.image_front_url, '🛒 *' + p.product_name + '*\n' + (p.brands ? '🏷️ ' + p.brands + '\n' : '') + (p.quantity ? '⚖️ ' + p.quantity + '\n' : '') + '━━━━━━━━━━━━━━━\n📊 Por 100g:\n' + linha('🔥 Energia', n['energy-kcal_100g'], ' kcal') + linha('🍬 Açúcar', n.sugars_100g, ' g') + linha('🧂 Sal', n.salt_100g, ' g') + linha('🧈 Gordura', n.fat_100g, ' g') + linha('💪 Proteína', n.proteins_100g, ' g') + (p.nutriscore_grade ? '🎯 Nutri-Score: ' + String(p.nutriscore_grade).toUpperCase() + '\n' : '') + '━━━━━━━━━━━━━━━\nFonte: Open Food Facts.');
  } catch (e) { await erro(sock, msg, '🛒 Produto "' + codigo + '" não está na base. Confere os números do código de barras.'); }
};
module.exports = { name: "produtocodigobarras", aliases: [], description: "Nutrientes do produto pelo código de barras: $produtocodigobarras <código>", run };
