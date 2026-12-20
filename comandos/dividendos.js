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
const run = async function runDividendos(sock, msg, args) {
  const bruto = (args[0] || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!bruto) { await responder(sock, msg.key.remoteJid, msg, '💸 *DIVIDENDOS*\n━━━━━━━━━━━━━━━\nUse: $dividendos <código da ação>\nEx: $dividendos PETR4'); return; }
  const simbolo = bruto.includes('.') ? bruto : bruto + '.SA';
  try {
    const d = await getJson('https://query1.finance.yahoo.com/v8/finance/chart/' + encodeURIComponent(simbolo) + '?range=2y&interval=1mo&events=div', 10000);
    const r = d.chart && d.chart.result && d.chart.result[0];
    const divs = r && r.events && r.events.dividends ? Object.values(r.events.dividends).sort((a, b) => b.date - a.date) : [];
    if (!divs.length) throw new Error('sem dividendos');
    const lista = divs.slice(0, 8).map((x) => '📅 ' + new Date(x.date * 1000).toLocaleDateString('pt-BR') + ' — R$ ' + fmt(x.amount, 4) + ' por ação').join('\n');
    const total12 = divs.filter((x) => x.date * 1000 > Date.now() - 365 * 86400000).reduce((s, x) => s + x.amount, 0);
    await responder(sock, msg.key.remoteJid, msg, '💸 *DIVIDENDOS — ' + bruto + '*\n━━━━━━━━━━━━━━━\n' + lista + '\n━━━━━━━━━━━━━━━\nÚltimos 12 meses: *R$ ' + fmt(total12, 2) + ' por ação*\nFonte: Yahoo Finance. Passado não garante pagamento futuro.');
  } catch (e) { await erro(sock, msg, '💸 Não achei dividendos de "' + bruto + '" nos últimos 2 anos. Confere o código. Ex: $dividendos ITUB4'); }
};
module.exports = { name: "dividendos", aliases: [], description: "Últimos dividendos pagos pela ação: $dividendos <código>", run };
