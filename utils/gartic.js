// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $gartic: o bot "desenha" a cena em emojis (texto garantido +
// telinha HTML animada de bônus) e o grupo adivinha digitando a
// resposta no grupo, sem prefixo. A tela HTML do WhatsApp NÃO
// devolve desenho/clique pro bot — por isso quem desenha é o bot
// e quem confere o acerto é o bot, no grupo. Uma rodada por grupo,
// palavra não repete até esgotar o banco da categoria naquele grupo.
const config = require('../config');
const db = require('./db');
const { CATEGORIAS } = require('./garticBanco');
const { idDoRemetente } = require('./identidade');

const TEMPO_RODADA_MS = 90 * 1000;
const rodadas = new Map(); // jid -> rodada ativa
const usados = new Map(); // jid|categoria -> Set de respostas já usadas

function norm(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}
const ARTIGOS = new Set(['o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas', 'de', 'do', 'da', 'dos', 'das', 'e']);
function semArtigos(s) {
  return norm(s).split(' ').filter(p => p && !ARTIGOS.has(p)).join(' ');
}
function distancia(a, b) {
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 2) return 99;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  }
  return dp[m][n];
}
// Acerto: igual sem acento/caixa, sem artigos, variação aceita do
// banco, ou errinho de digitação (1 letra em palavra longa).
function confere(chute, item) {
  const c = norm(chute), cs = semArtigos(chute);
  if (!c || c.length < 2) return false;
  const alvos = [item.resposta, ...(item.variacoes || [])];
  for (const alvo of alvos) {
    const a = norm(alvo), as = semArtigos(alvo);
    if (c === a || cs === as || c === as || cs === a) return true;
    if (as.length >= 6 && distancia(cs, as) <= 1) return true;
    if (as.length >= 12 && distancia(cs, as) <= 2) return true;
  }
  return false;
}
function quase(chute, item) {
  const cs = semArtigos(chute);
  if (cs.length < 4) return false;
  return [item.resposta, ...(item.variacoes || [])]
    .some(alvo => { const as = semArtigos(alvo); return as.length >= 5 && distancia(cs, as) <= 2; });
}

function resolverCategoria(texto) {
  const t = norm(texto).replace(/ /g, '');
  if (!t || t === 'geral' || t === 'aleatorio' || t === 'sorteia') return null;
  const apelidos = {
    filme: 'filme', filmes: 'filme', cinema: 'filme',
    animal: 'animal', animais: 'animal', bicho: 'animal', bichos: 'animal',
    comida: 'comida', comidas: 'comida', prato: 'comida',
    objeto: 'objeto', objetos: 'objeto', coisa: 'objeto', coisas: 'objeto',
    profissao: 'profissao', profissoes: 'profissao', trabalho: 'profissao',
    lugar: 'lugar', lugares: 'lugar', local: 'lugar', cidade: 'lugar', pais: 'lugar',
  };
  return apelidos[t] || undefined; // undefined = categoria inválida
}

function sortear(jid, categoria) {
  const cat = categoria || Object.keys(CATEGORIAS)[Math.floor(Math.random() * Object.keys(CATEGORIAS).length)];
  const itens = CATEGORIAS[cat].itens;
  const chave = jid + '|' + cat;
  let set = usados.get(chave);
  if (!set) { set = new Set(); usados.set(chave, set); }
  if (set.size >= itens.length) set.clear(); // esgotou o banco: recomeça
  let item;
  do { item = itens[Math.floor(Math.random() * itens.length)]; } while (set.has(item.resposta));
  set.add(item.resposta);
  return { categoria: cat, item };
}

function mascara(resposta, revelarPrimeira) {
  return resposta.split(' ').map(palavra => {
    const letras = [...palavra];
    return letras.map((l, i) => (revelarPrimeira && i === 0 ? l.toUpperCase() : '_')).join(' ');
  }).join('   ');
}
function totalBanco() {
  return Object.values(CATEGORIAS).reduce((s, c) => s + c.itens.length, 0);
}
function textoCategorias() {
  const p = config.prefix || '$';
  const linhas = Object.entries(CATEGORIAS)
    .map(([chave, c]) => `${c.emoji} *${p}gartic ${chave}* — ${c.itens.length} desenhos`);
  return `🎨 *GARTIC — CATEGORIAS*\n━━━━━━━━━━━━━━━\n${linhas.join('\n')}\n🎲 *${p}gartic* — categoria sorteada\n━━━━━━━━━━━━━━━\n📚 Banco com *${totalBanco()} desenhos*, sem repetir na rodada!\n✍️ O grupo adivinha digitando a resposta no grupo, sem prefixo.`;
}

function htmlDesenho(rodada) {
  const { escaparHtml, nomeBot } = require('./html');
  const cat = CATEGORIAS[rodada.categoria];
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">` +
    `<style>body{margin:0;font-family:sans-serif;background:#111827;color:#fff;text-align:center;padding:18px}` +
    `.cat{font-size:15px;opacity:.85;letter-spacing:1px}.desenho{font-size:64px;margin:22px 0;animation:pula 1.2s ease-in-out infinite}` +
    `@keyframes pula{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-12px) scale(1.06)}}` +
    `.barra{height:10px;background:#374151;border-radius:99px;overflow:hidden;margin:16px 8px}` +
    `.tempo{height:100%;background:#22c55e;width:100%;animation:corre ${TEMPO_RODADA_MS / 1000}s linear forwards}` +
    `@keyframes corre{from{width:100%}to{width:0%}}.dica{font-size:14px;opacity:.9}</style></head><body>` +
    `<div class="cat">🎨 GARTIC • ${escaparHtml(cat.nome.toUpperCase())}</div>` +
    `<div class="desenho">${escaparHtml(rodada.item.desenho)}</div>` +
    `<div class="barra"><div class="tempo"></div></div>` +
    `<div class="dica">Digita a resposta no grupo, sem prefixo! ⏳ ${TEMPO_RODADA_MS / 1000}s</div>` +
    `<div class="dica" style="margin-top:10px;opacity:.6">${nomeBot()}</div></body></html>`;
}

function limparTimers(rodada) {
  (rodada.timers || []).forEach(t => clearTimeout(t));
  rodada.timers = [];
}
function encerrar(jid) {
  const r = rodadas.get(jid);
  if (r) limparTimers(r);
  rodadas.delete(jid);
  return r;
}

async function enviar(sock, jid, texto, mentions) {
  const { aplicarNomeBot } = require('./header');
  await sock.sendMessage(jid, { text: aplicarNomeBot(texto), ...(mentions ? { mentions } : {}) });
}

async function abrirRodada(sock, msg, categoriaPedida) {
  const jid = msg.key.remoteJid;
  const p = config.prefix || '$';
  if (rodadas.has(jid)) {
    const r = rodadas.get(jid);
    const restante = Math.max(1, Math.ceil((r.expira - Date.now()) / 1000));
    await enviar(sock, jid, `🎨 Já tem um Gartic rolando aqui! (${CATEGORIAS[r.categoria].emoji} ${CATEGORIAS[r.categoria].nome}, faltam ${restante}s)\n${r.item.desenho}\n✍️ Digita a resposta no grupo ou *${p}gartic parar*.`);
    return null;
  }
  const { categoria, item } = sortear(jid, categoriaPedida);
  const cat = CATEGORIAS[categoria];
  const rodada = {
    jid, categoria, item,
    abriuPor: idDoRemetente(msg, sock),
    abriuNome: msg.pushName || 'alguém',
    inicio: Date.now(), expira: Date.now() + TEMPO_RODADA_MS,
    dicas: 0, timers: [], quaseAvisados: new Set(),
  };
  rodadas.set(jid, rodada);
  // Telinha animada de bônus; se o WhatsApp recusar, o texto abaixo
  // já leva o desenho — nunca fica sem desenho.
  try { await require('./html').enviarHtml(sock, jid, htmlDesenho(rodada)); } catch (e) { /* reserva é o texto */ }
  await enviar(sock, jid,
    `🎨 *GARTIC — ${cat.emoji} ${cat.nome.toUpperCase()}*\n━━━━━━━━━━━━━━━\n\n${item.desenho}\n\n━━━━━━━━━━━━━━━\n✍️ Que desenho é esse? Digita a resposta aqui no grupo, *sem prefixo*!\n⏳ Você tem *${TEMPO_RODADA_MS / 1000} segundos* • 🏆 Quem acertar ganha pontos e moedas`);
  rodada.timers.push(setTimeout(() => { dicaAutomatica(sock, jid, 1).catch(() => {}); }, 30000));
  rodada.timers.push(setTimeout(() => { dicaAutomatica(sock, jid, 2).catch(() => {}); }, 60000));
  rodada.timers.push(setTimeout(() => { expirar(sock, jid).catch(() => {}); }, TEMPO_RODADA_MS));
  rodada.timers.forEach(t => t.unref && t.unref());
  return rodada;
}

async function dicaAutomatica(sock, jid, nivel) {
  const r = rodadas.get(jid);
  if (!r || r.dicas >= nivel) return;
  r.dicas = nivel;
  const cat = CATEGORIAS[r.categoria];
  const letras = r.item.resposta.replace(/[^A-Za-zÀ-ÿ0-9]/g, '').length;
  const texto = nivel === 1
    ? `💡 *Dica:* é ${cat.emoji} *${cat.nome}*, com *${letras} letras*\n${mascara(r.item.resposta, false)}`
    : `💡 *Última dica:* começa assim 👇\n${mascara(r.item.resposta, true)}\n⏳ Corre, tá acabando o tempo!`;
  await enviar(sock, jid, texto);
}
async function pedirDica(sock, msg) {
  const jid = msg.key.remoteJid;
  const r = rodadas.get(jid);
  if (!r) { await enviar(sock, jid, `🎨 Nenhum Gartic rolando. Abre um com *${config.prefix || '$'}gartic filme*!`); return; }
  if (r.dicas >= 2) { await enviar(sock, jid, '💡 Já dei todas as dicas! Olha o desenho de novo: ' + r.item.desenho); return; }
  await dicaAutomatica(sock, jid, r.dicas + 1);
}
async function expirar(sock, jid) {
  const r = rodadas.get(jid);
  if (!r) return;
  encerrar(jid);
  await enviar(sock, jid, `⏰ *TEMPO ESGOTADO!*\nNinguém acertou 😅 Era: *${r.item.resposta}* ${r.item.desenho}\n👉 Manda *${config.prefix || '$'}gartic ${r.categoria}* pra outra rodada!`);
}
async function parar(sock, msg) {
  const jid = msg.key.remoteJid;
  const r = rodadas.get(jid);
  if (!r) { await enviar(sock, jid, '🎨 Nenhum Gartic rolando aqui.'); return; }
  const quem = idDoRemetente(msg, sock);
  let pode = quem && r.abriuPor && quem === r.abriuPor;
  if (!pode && jid.endsWith('@g.us') && quem) {
    try { pode = await require('./grupo').ehAdmin(sock, jid, quem); } catch (e) { pode = false; }
  }
  if (!pode && !jid.endsWith('@g.us')) pode = true;
  if (!pode) { await enviar(sock, jid, '🛡️ Só quem abriu a rodada ou um ADM pode parar o Gartic.'); return; }
  encerrar(jid);
  await enviar(sock, jid, `🏳️ Rodada encerrada! Era: *${r.item.resposta}* ${r.item.desenho}`);
}

// Ranking persistido por grupo (database/gartic.json, fora do zip).
function lerRanking() { return db.read('gartic.json', {}); }
function registrarAcerto(jid, id, nome, pontos) {
  const dados = lerRanking();
  if (!dados[jid]) dados[jid] = {};
  const chave = String(id || nome);
  if (!dados[jid][chave]) dados[jid][chave] = { nome, pontos: 0, acertos: 0 };
  dados[jid][chave].nome = nome;
  dados[jid][chave].pontos += pontos;
  dados[jid][chave].acertos += 1;
  db.write('gartic.json', dados);
  return dados[jid][chave];
}
async function mostrarRanking(sock, msg) {
  const jid = msg.key.remoteJid;
  const dados = lerRanking()[jid] || {};
  const lista = Object.values(dados).sort((a, b) => b.pontos - a.pontos).slice(0, 10);
  if (!lista.length) {
    await enviar(sock, jid, `🏆 *RANKING DO GARTIC*\nNinguém pontuou ainda aqui. Abre uma rodada com *${config.prefix || '$'}gartic filme*!`);
    return;
  }
  const medalhas = ['🥇', '🥈', '🥉'];
  const linhas = lista.map((u, i) => `${medalhas[i] || '🎨'} *${i + 1}º ${u.nome}* — ${u.pontos} pts (${u.acertos} acerto${u.acertos === 1 ? '' : 's'})`);
  await enviar(sock, jid, `🏆 *RANKING DO GARTIC*\n━━━━━━━━━━━━━━━\n${linhas.join('\n')}`);
}

// Hook de mensagem sem prefixo (index.js, antes do aluguel igual ao
// voto da eleição): só age se tem rodada ativa neste grupo.
async function processarChute(sock, msg, body) {
  const jid = msg.key.remoteJid;
  const r = rodadas.get(jid);
  if (!r || !body) return false;
  const chute = String(body).trim();
  if (chute.length < 2 || chute.length > 80) return false;
  if (Date.now() > r.expira) { await expirar(sock, jid); return true; }
  if (!confere(chute, r.item)) {
    if (quase(chute, r.item)) {
      const quem = idDoRemetente(msg, sock) || msg.pushName || '?';
      if (!r.quaseAvisados.has(quem)) {
        r.quaseAvisados.add(quem);
        await enviar(sock, jid, '🔥 *Quase!* Tá bem pertinho, confere a escrita e tenta de novo!');
        return true;
      }
    }
    return false; // chute errado não vira spam; conversa segue normal
  }
  encerrar(jid);
  const segundos = Math.max(0, (Date.now() - r.inicio) / 1000);
  const pontos = 100 + Math.max(0, Math.round(100 - segundos)); // rápido = mais
  const id = idDoRemetente(msg, sock);
  const nome = msg.pushName || 'jogador(a)';
  const registro = registrarAcerto(jid, id, nome, pontos);
  // Moedas do RPG (se a pessoa tiver conta) + XP do bot, sem duplicar sistema.
  let moedas = 0;
  try {
    const rpg = require('./rpg');
    const conta = rpg.resolverConta(msg, sock);
    if (conta && conta.u) {
      moedas = Math.round(pontos / 2);
      rpg.creditar(conta.u, moedas);
      rpg.save(conta.id, conta.u);
    }
  } catch (e) { moedas = 0; }
  try { if (id) require('./nivel').addXP(id, 10, nome); } catch (e) { /* XP é bônus */ }
  const mencao = id && id.endsWith('@s.whatsapp.net') ? '@' + id.split('@')[0] : nome;
  await enviar(sock, jid,
    `🎉 *ACERTOU, ${mencao}!*\n━━━━━━━━━━━━━━━\n🎨 O desenho era: *${r.item.resposta}* ${r.item.desenho}\n🏆 +${pontos} pontos${moedas ? ` • 🪙 +${moedas} moedas` : ''} • Total no ranking: *${registro.pontos} pts*\n👉 Manda *${config.prefix || '$'}gartic ${r.categoria}* pra continuar!`,
    id ? [id] : null);
  return true;
}

module.exports = {
  abrirRodada, parar, pedirDica, mostrarRanking, processarChute,
  resolverCategoria, textoCategorias, confere, norm, totalBanco,
  temRodada: jid => rodadas.has(jid), _rodadas: rodadas, _usados: usados, CATEGORIAS,
};
