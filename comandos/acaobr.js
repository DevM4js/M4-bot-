// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Frente 5 (meta 2K): consultas com API gratuita verificada, IA e mídia/ferramentas.
const { responder } = require('../utils/header');
const apis = require('../utils/apis');
const CFG = {"uso":"📈 *AÇÃO DA B3*\n━━━━━━━━━━━━━━━\nUse: $acaobr <código>\nEx: $acaobr PETR4\nEx: $acaobr VALE3","sufixo":".SA","emoji":"📈","dica":"Confere o código da B3. Ex: $acaobr ITUB4"};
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
const run = async function runAcaoGenerica(sock, msg, args) {
  const bruto = (args[0] || '').toUpperCase().replace(/[^A-Z0-9.^=-]/g, '');
  if (!bruto) { await responder(sock, msg.key.remoteJid, msg, CFG.uso); return; }
  const simbolo = CFG.sufixo && !bruto.includes('.') && !bruto.startsWith('^') ? bruto + CFG.sufixo : bruto;
  try {
    const d = await getJson('https://query1.finance.yahoo.com/v8/finance/chart/' + encodeURIComponent(simbolo) + '?range=5d&interval=1d', 10000);
    const r = d.chart && d.chart.result && d.chart.result[0];
    if (!r || !r.meta) throw new Error('vazio');
    const m = r.meta;
    const variacao = m.regularMarketChangePercent;
    const seta = variacao > 0 ? '▲' : variacao < 0 ? '▼' : '➖';
    await responder(sock, msg.key.remoteJid, msg, CFG.emoji + ' *' + (m.longName || m.shortName || simbolo) + '* (' + simbolo + ')\n━━━━━━━━━━━━━━━\n💰 Preço: *' + m.currency + ' ' + fmt(m.regularMarketPrice, 2) + '* ' + seta + ' ' + fmt(Math.abs(variacao || 0), 2) + '% hoje\n📈 Máx. do dia: ' + fmt(m.regularMarketDayHigh, 2) + ' | Mín.: ' + fmt(m.regularMarketDayLow, 2) + '\n📊 52 semanas: ' + fmt(m.fiftyTwoWeekLow, 2) + ' a ' + fmt(m.fiftyTwoWeekHigh, 2) + '\n━━━━━━━━━━━━━━━\nFonte: Yahoo Finance. Não é recomendação de investimento.');
  } catch (e) { await erro(sock, msg, CFG.emoji + ' Não achei o código "' + bruto + '". ' + CFG.dica); }
};
module.exports = { name: "acaobr", aliases: [], description: "Preço de ação brasileira (B3): $acaobr <código>", run };
