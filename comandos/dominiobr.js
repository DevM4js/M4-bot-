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
const run = async function runDominioBr(sock, msg, args) {
  const dominio = (args[0] || '').toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  if (!dominio || !dominio.includes('.')) { await responder(sock, msg.key.remoteJid, msg, '🌐 *DOMÍNIO .BR*\n━━━━━━━━━━━━━━━\nUse: $dominiobr <dominio.br>\nEx: $dominiobr minhaloja.com.br'); return; }
  try {
    const d = await getJson('https://brasilapi.com.br/api/registrobr/v1/' + encodeURIComponent(dominio), 10000);
    if (!d || !d.status) throw new Error('vazio');
    if (d.status === 'AVAILABLE') { await responder(sock, msg.key.remoteJid, msg, '🌐 *' + d.fqdn + '*\n━━━━━━━━━━━━━━━\n✅ Parece *livre* pra registrar no Registro.br!\nCorre antes que peguem: registro.br'); return; }
    await responder(sock, msg.key.remoteJid, msg, '🌐 *' + d.fqdn + '*\n━━━━━━━━━━━━━━━\nStatus: *' + d.status + '*' + (d['expires-at'] ? '\n📅 Vence em: ' + new Date(d['expires-at']).toLocaleDateString('pt-BR') : '') + (d.hosts && d.hosts.length ? '\n🖥️ Servidores: ' + d.hosts.slice(0, 3).join(', ') : '') + '\nFonte: Registro.br via BrasilAPI.');
  } catch (e) { await erro(sock, msg, '🌐 Não consegui consultar "' + dominio + '". Só funciona com domínio .br. Ex: $dominiobr exemplo.com.br'); }
};
module.exports = { name: "dominiobr", aliases: [], description: "Domínio .br está livre ou registrado: $dominiobr <dominio.br>", run };
