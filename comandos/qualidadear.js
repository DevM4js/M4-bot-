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
const run = async function runQualidadeAr(sock, msg, args) {
  const cidade = args.join(' ').trim() || 'São Paulo';
  try {
    const c = await geocodificar(cidade);
    const d = await getJson('https://air-quality-api.open-meteo.com/v1/air-quality?latitude=' + c.latitude + '&longitude=' + c.longitude + '&current=us_aqi,pm2_5,pm10,ozone,nitrogen_dioxide,carbon_monoxide', 10000);
    const a = d.current || {};
    if (a.us_aqi == null) throw new Error('vazio');
    const nivel = a.us_aqi <= 50 ? '🟢 Boa' : a.us_aqi <= 100 ? '🟡 Moderada' : a.us_aqi <= 150 ? '🟠 Ruim pra grupos sensíveis' : a.us_aqi <= 200 ? '🔴 Ruim' : '🟣 Muito ruim';
    await responder(sock, msg.key.remoteJid, msg, '🌫️ *QUALIDADE DO AR — ' + c.name + '*\n━━━━━━━━━━━━━━━\nÍndice AQI: *' + fmt(a.us_aqi) + '* — ' + nivel + '\n😷 PM2.5: ' + fmt(a.pm2_5, 1) + ' µg/m³ | PM10: ' + fmt(a.pm10, 1) + ' µg/m³\n🧪 Ozônio: ' + fmt(a.ozone, 1) + ' | NO₂: ' + fmt(a.nitrogen_dioxide, 1) + ' | CO: ' + fmt(a.carbon_monoxide) + ' µg/m³\n━━━━━━━━━━━━━━━\nFonte: Open-Meteo. AQI até 50 é bom; acima de 150, evita esforço na rua.');
  } catch (e) { await erro(sock, msg, '🌫️ Não consegui ver a qualidade do ar de "' + cidade + '" agora. Confere o nome da cidade e tenta de novo. Ex: $qualidadear Curitiba'); }
};
module.exports = { name: "qualidadear", aliases: [], description: "Qualidade do ar da cidade (AQI, PM2.5): $qualidadear <cidade>", run };
