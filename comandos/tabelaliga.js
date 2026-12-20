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
const run = async function runTabelaLiga(sock, msg, args) {
  const ligas = { brasileirao: [4351, 'Brasileirão Série A', String(new Date().getFullYear())], premier: [4328, 'Premier League', null], laliga: [4335, 'La Liga', null], seriea: [4332, 'Serie A (Itália)', null], bundesliga: [4331, 'Bundesliga', null], ligue1: [4334, 'Ligue 1', null] };
  const chave = slug(args.join(' ')).replace(/-/g, '');
  if (!ligas[chave]) { await responder(sock, msg.key.remoteJid, msg, '🏆 *TABELA DA LIGA*\n━━━━━━━━━━━━━━━\nUse: $tabelaliga <liga>\nLigas: brasileirao, premier, laliga, seriea, bundesliga, ligue1\nEx: $tabelaliga brasileirao'); return; }
  const [id, nome, temporadaFixa] = ligas[chave];
  const ano = new Date().getFullYear();
  const temporadas = temporadaFixa ? [temporadaFixa, String(ano - 1)] : [ano + '-' + (ano + 1), (ano - 1) + '-' + ano];
  try {
    let tabela = null, temporadaUsada = '';
    for (const temp of temporadas) {
      const d = await getJson('https://www.thesportsdb.com/api/v1/json/123/lookuptable.php?l=' + id + '&s=' + temp, 10000);
      if (d.table && d.table.length) { tabela = d.table; temporadaUsada = temp; break; }
    }
    if (!tabela) throw new Error('vazio');
    const linhas = tabela.slice(0, 10).map((t) => t.intRank + 'º *' + t.strTeam + '* — ' + t.intPoints + ' pts (' + t.intPlayed + ' jogos)');
    const ultimos = tabela.length > 10 ? tabela.slice(-4).map((t) => t.intRank + 'º ' + t.strTeam + ' — ' + t.intPoints + ' pts') : [];
    await responder(sock, msg.key.remoteJid, msg, '🏆 *' + nome.toUpperCase() + ' ' + temporadaUsada + '*\n━━━━━━━━━━━━━━━\n' + linhas.join('\n') + (ultimos.length ? '\n━━━━━━━━━━━━━━━\n🔻 Zona de baixo:\n' + ultimos.join('\n') : '') + '\nFonte: TheSportsDB (a fonte gratuita pode mostrar só o topo da tabela).');
  } catch (e) { await erro(sock, msg, '🏆 Não consegui a tabela do ' + nome + ' agora.'); }
};
module.exports = { name: "tabelaliga", aliases: [], description: "Tabela da liga de futebol: $tabelaliga <liga>", run };
