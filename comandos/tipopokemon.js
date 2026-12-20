// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Frente 5 (meta 2K): consultas com API gratuita verificada, IA e mídia/ferramentas.
const { responder } = require('../utils/header');
const apis = require('../utils/apis');
const CFG = {"endpoint":"type","emoji":"🎭","uso":"🎭 *TIPO POKÉMON*\n━━━━━━━━━━━━━━━\nUse: $tipopokemon <tipo em inglês>\nEx: $tipopokemon fire (fogo)\nEx: $tipopokemon water (água)","dica":"Tipos: fire, water, grass, electric, dragon, fairy..."};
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
const run = async function runPokeDetalhe(sock, msg, args) {
  const q = slug(args.join(' '));
  if (!q) { await responder(sock, msg.key.remoteJid, msg, CFG.uso); return; }
  try {
    const d = await getJson('https://pokeapi.co/api/v2/' + CFG.endpoint + '/' + encodeURIComponent(q), 10000);
    if (!d || !d.name) throw new Error('vazio');
    let texto = CFG.emoji + ' *' + d.name.replace(/-/g, ' ').toUpperCase() + '*\n━━━━━━━━━━━━━━━\n';
    if (CFG.endpoint === 'type') {
      const rel = d.damage_relations || {};
      const nomes = (arr) => (arr || []).map((x) => x.name).join(', ') || 'nenhum';
      texto += '💥 Causa dano dobrado em: ' + nomes(rel.double_damage_to) + '\n🛡️ Recebe dano dobrado de: ' + nomes(rel.double_damage_from) + '\n🚫 Não afeta: ' + nomes(rel.no_damage_to) + '\n🧱 Imune a: ' + nomes(rel.no_damage_from) + '\n👾 Pokémon desse tipo: ' + (d.pokemon || []).length;
    } else if (CFG.endpoint === 'ability') {
      const efeito = ((d.effect_entries || []).find((e) => e.language.name === 'en') || {}).short_effect || '';
      texto += efeito + '\n👾 Pokémon com essa habilidade: ' + (d.pokemon || []).length;
    } else if (CFG.endpoint === 'move') {
      texto += '🎭 Tipo: ' + (d.type && d.type.name) + ' | Classe: ' + (d.damage_class && d.damage_class.name) + '\n💥 Poder: ' + (d.power || '—') + ' | 🎯 Precisão: ' + (d.accuracy || '—') + '% | PP: ' + d.pp + '\n' + (((d.effect_entries || []).find((e) => e.language.name === 'en') || {}).short_effect || '');
    } else if (CFG.endpoint === 'item') {
      const efeito = ((d.effect_entries || []).find((e) => e.language.name === 'en') || {}).short_effect || '';
      texto += efeito + '\n💰 Custo no jogo: ' + fmt(d.cost) + ' Pokédólares';
    } else if (CFG.endpoint === 'berry') {
      texto += '🌱 Cresce em ' + d.growth_time + 'h | Colhe até ' + d.max_harvest + '\n📏 Tamanho: ' + d.size + ' | Firmeza: ' + (d.firmness && d.firmness.name) + '\n👅 Sabores: ' + (d.flavors || []).filter((f) => f.potency > 0).map((f) => f.flavor.name + ' ' + f.potency).join(', ');
    }
    texto += '\n━━━━━━━━━━━━━━━\nFonte: PokéAPI (nomes em inglês).';
    const img = d.sprites && d.sprites.default;
    await foto(sock, msg, img, texto);
  } catch (e) { await erro(sock, msg, CFG.emoji + ' Não achei "' + q + '". ' + CFG.dica); }
};
module.exports = { name: "tipopokemon", aliases: [], description: "Vantagens e fraquezas do tipo Pokémon: $tipopokemon <tipo em inglês>", run };
