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
const run = async function runAlongamento(sock, msg, args) {
  const rotinas = [
    ['Pescoço e ombros (2 min)', '1. Inclina a cabeça pro lado direito, segura 20s. Troca.\n2. Gira os ombros pra trás, 10x.\n3. Entrelaça os dedos e estica os braços pra frente, 20s.\n4. Abre o peito com as mãos atrás das costas, 20s.'],
    ['Coluna e costas (3 min)', '1. Gato-vaca: de quatro, arqueia e arredonda as costas, 8x devagar.\n2. Sentado, gira o tronco pra cada lado, 20s.\n3. Deita e abraça os joelhos no peito, 30s.\n4. Levanta devagar, uma vértebra por vez.'],
    ['Pernas (3 min)', '1. Em pé, segura um pé atrás (quadríceps), 30s cada lado.\n2. Calcanhar no chão, ponta do pé pra cima (panturrilha), 30s.\n3. Abre as pernas e desce pro lado (adutor), 30s cada.\n4. Sentado, alcança os pés sem forçar, 30s.'],
    ['Pra quem fica no celular/PC (2 min)', '1. Olha pra longe por 20s (descansa a vista).\n2. Queixo pra dentro, como fazendo papada, 5x.\n3. Estica os dedos bem abertos, 10s, e fecha o punho, 10s.\n4. Levanta, anda 1 minuto e bebe água.'],
  ];
  const r = rotinas[Math.floor(Math.random() * rotinas.length)];
  await responder(sock, msg.key.remoteJid, msg, '🧘 *ALONGAMENTO — ' + r[0] + '*\n━━━━━━━━━━━━━━━\n' + r[1] + '\n━━━━━━━━━━━━━━━\nSem dor forte: alongar é puxar de leve, respirando. Manda de novo pra outra rotina!');
};
module.exports = { name: "alongamento", aliases: [], description: "Rotina rápida de alongamento guiada", run };
