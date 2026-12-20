// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Frente 5 (meta 2K): consultas com API gratuita verificada, IA e mídia/ferramentas.
const { responder } = require('../utils/header');
const apis = require('../utils/apis');
const CFG = {"emoji":"📢","titulo":"ANÚNCIO PRO GRUPO","uso":"📢 *IA ANÚNCIO PRO GRUPO*\n━━━━━━━━━━━━━━━\nUse: $iaanunciogrupo <o aviso>\nEx: $iaanunciogrupo amanha o bot vai ficar fora do ar das 14h as 15h pra manutencao","prompt":"Formate este aviso como anúncio bonito pra grupo de WhatsApp: {texto}. Título em negrito com emoji, informações em tópicos, sem exagerar nos emojis. Entregue pronto pra copiar e colar."};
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
const run = async function runIaGenerica(sock, msg, args) {
  const texto = args.join(' ').trim();
  if (!texto) { await responder(sock, msg.key.remoteJid, msg, CFG.uso); return; }
  await responder(sock, msg.key.remoteJid, msg, CFG.emoji + ' Pensando...');
  const prompt = CFG.prompt.replace('{texto}', texto.slice(0, 1200)) + ' Responda em português do Brasil, direto e organizado pra ler no WhatsApp, sem enrolação e sem repetir o pedido.';
  const resposta = await perguntarIA(prompt);
  if (!resposta) { await responder(sock, msg.key.remoteJid, msg, CFG.emoji + ' A IA não respondeu agora 😅\nEla é gratuita e tem limite de uso — tenta de novo daqui a pouco.'); return; }
  await responder(sock, msg.key.remoteJid, msg, CFG.emoji + ' *' + CFG.titulo + '*\n━━━━━━━━━━━━━━━\n' + resposta);
};
module.exports = { name: "iaanunciogrupo", aliases: [], description: "IA formata anúncio pra grupo: $iaanunciogrupo <aviso>", run };
