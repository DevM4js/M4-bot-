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
const run = async function runOndasPraia(sock, msg, args) {
  const cidade = args.join(' ').trim() || 'Santos';
  try {
    const c = await geocodificar(cidade);
    const d = await getJson('https://marine-api.open-meteo.com/v1/marine?latitude=' + c.latitude + '&longitude=' + c.longitude + '&current=wave_height,wave_period,wave_direction,sea_surface_temperature&daily=wave_height_max&timezone=auto&forecast_days=2', 10000);
    const a = d.current || {};
    if (a.wave_height == null) throw new Error('sem mar');
    const dirs = ['N', 'NE', 'L', 'SE', 'S', 'SO', 'O', 'NO'];
    const dir = a.wave_direction != null ? dirs[Math.round(a.wave_direction / 45) % 8] : '—';
    await responder(sock, msg.key.remoteJid, msg, '🌊 *ONDAS — ' + c.name + '*\n━━━━━━━━━━━━━━━\nAltura agora: *' + fmt(a.wave_height, 2) + ' m*\nPeríodo: ' + fmt(a.wave_period, 1) + ' s | Direção: ' + dir + '\n🌡️ Água do mar: ' + fmt(a.sea_surface_temperature, 1) + '°C' + (d.daily && d.daily.wave_height_max && d.daily.wave_height_max[1] != null ? '\nAmanhã, onda máxima: ' + fmt(d.daily.wave_height_max[1], 2) + ' m' : '') + '\n━━━━━━━━━━━━━━━\nFonte: Open-Meteo Marine. Só funciona em cidade de praia.');
  } catch (e) { await erro(sock, msg, '🌊 Não achei dados de onda pra "' + cidade + '". Tenta uma cidade de praia. Ex: $ondaspraia Florianópolis'); }
};
module.exports = { name: "ondaspraia", aliases: [], description: "Altura das ondas e temperatura do mar: $ondaspraia <cidade de praia>", run };
