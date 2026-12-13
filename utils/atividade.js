// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Atividade por grupo: último visto (anti-fake/inativos) e
// contadores do $perfil/$rankativo (mensagens, comandos,
// figurinhas e primeiro visto), por grupo e por pessoa.
// Cache em memória com gravação agrupada a cada 5s pra não travar
// o bot escrevendo arquivo a cada mensagem.
// Runtime: database/atividade.json
const db = require('./db');
let cache = null;
let sujo = false;
let timer = null;
function ler() {
  if (!cache) {
    cache = db.read('atividade.json', { grupos: {}, antifake: {}, perfis: {} });
    if (!cache.grupos) cache.grupos = {};
    if (!cache.antifake) cache.antifake = {};
    if (!cache.perfis) cache.perfis = {};
  }
  return cache;
}
function flush() {
  if (!sujo || !cache) return;
  sujo = false;
  try { db.write('atividade.json', cache); } catch (e) { sujo = true; }
}
function agendarFlush() {
  sujo = true;
  if (timer) return;
  timer = setTimeout(() => { timer = null; flush(); }, 5000);
  if (timer.unref) timer.unref();
}
function registrar(jid, sender) {
  if (!jid || !sender || !jid.endsWith('@g.us')) return;
  const all = ler();
  if (!all.grupos[jid]) all.grupos[jid] = {};
  const antes = all.grupos[jid][sender] || 0;
  if (Date.now() - antes < 60000) return;
  all.grupos[jid][sender] = Date.now();
  agendarFlush();
}
function ultimoVisto(jid, sender) {
  const all = ler();
  return (all.grupos[jid] && all.grupos[jid][sender]) || 0;
}
function registrarMensagem(jid, sender, opcoes) {
  if (!jid || !sender || !jid.endsWith('@g.us')) return;
  const all = ler();
  if (!all.perfis[jid]) all.perfis[jid] = {};
  const agora = Date.now();
  const p = all.perfis[jid][sender] || { mensagens: 0, comandos: 0, figurinhas: 0, primeiroVisto: agora, ultimoVisto: agora, nome: '' };
  p.mensagens = (p.mensagens || 0) + 1;
  if (opcoes && opcoes.comando) p.comandos = (p.comandos || 0) + 1;
  if (opcoes && opcoes.figurinha) p.figurinhas = (p.figurinhas || 0) + 1;
  if (!p.primeiroVisto) p.primeiroVisto = agora;
  p.ultimoVisto = agora;
  if (opcoes && opcoes.nome) p.nome = opcoes.nome;
  all.perfis[jid][sender] = p;
  agendarFlush();
}
function registrarEntrada(jid, sender) {
  if (!jid || !sender || !jid.endsWith('@g.us')) return;
  const all = ler();
  if (!all.perfis[jid]) all.perfis[jid] = {};
  if (!all.perfis[jid][sender]) {
    all.perfis[jid][sender] = { mensagens: 0, comandos: 0, figurinhas: 0, primeiroVisto: Date.now(), ultimoVisto: Date.now(), nome: '' };
    agendarFlush();
  }
}
function perfilGrupo(jid, ids) {
  const all = ler();
  const doGrupo = all.perfis[jid] || {};
  let mensagens = 0, comandos = 0, figurinhas = 0, primeiroVisto = 0, ultimoVisto = 0, nome = '';
  for (const id of ids || []) {
    const p = doGrupo[id];
    if (!p) continue;
    mensagens += p.mensagens || 0;
    comandos += p.comandos || 0;
    figurinhas += p.figurinhas || 0;
    if (p.primeiroVisto && (!primeiroVisto || p.primeiroVisto < primeiroVisto)) primeiroVisto = p.primeiroVisto;
    if (p.ultimoVisto > ultimoVisto) ultimoVisto = p.ultimoVisto;
    if (p.nome) nome = p.nome;
  }
  return { mensagens, comandos, figurinhas, primeiroVisto, ultimoVisto, nome };
}
// Todos os contadores de um grupo (ranks de brincadeira usam como
// plano B quando o metadata do grupo não responde).
function perfisGrupo(jid) {
  return { ...(ler().perfis[jid] || {}) };
}
function antifakeLigado(jid) { return !!ler().antifake[jid]; }
function setAntifake(jid, on) {
  const all = ler();
  if (on) all.antifake[jid] = true; else delete all.antifake[jid];
  sujo = true; flush();
}
module.exports = { registrar, ultimoVisto, antifakeLigado, setAntifake, registrarMensagem, registrarEntrada, perfilGrupo, perfisGrupo, flush };
