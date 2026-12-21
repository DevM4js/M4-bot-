// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $x9: o bot conta tudo que aconteceu no grupo — quem entrou/saiu,
// quem foi removido, quem virou/perdeu ADM (e quem promoveu/rebaixou),
// quem fechou/abriu o grupo, quem mudou nome/foto/descrição etc.
// Registro em database/x9.json, últimos 100 eventos por grupo.
// Só evento de grupo: NÃO guarda conteúdo de mensagem, mídia nem
// visualização única. Nome exibido é o nome da pessoa; sem nome
// conhecido vira "um membro"/"alguém" — número cru/LID nunca aparece.
// Evento de antes da atualização não existe: conta daí pra frente.
const db = require('./db');
const { normalizarJid, mesmoUsuario } = require('./identidade');

const LIMITE = 100;
const ARQUIVO = 'x9.json';

function load() {
  const d = db.read(ARQUIVO, {});
  if (!d || typeof d !== 'object') return { grupos: {} };
  if (!d.grupos || typeof d.grupos !== 'object') d.grupos = {};
  return d;
}
function save(d) { try { db.write(ARQUIVO, d); } catch (e) {} }
function grupoDe(d, jid) {
  if (!d.grupos[jid]) d.grupos[jid] = { on: true, eventos: [], nomes: {} };
  const g = d.grupos[jid];
  if (!Array.isArray(g.eventos)) g.eventos = [];
  if (!g.nomes || typeof g.nomes !== 'object') g.nomes = {};
  if (g.on === undefined) g.on = true;
  return g;
}
function ligado(jid) { return grupoDe(load(), jid).on !== false; }
function setLigado(jid, on) {
  const d = load();
  grupoDe(d, jid).on = !!on;
  save(d);
}
function eventos(jid) { return grupoDe(load(), jid).eventos.slice(); }
function limpar(jid) {
  const d = load();
  const g = grupoDe(d, jid);
  const quantos = g.eventos.length;
  g.eventos = [];
  save(d);
  return quantos;
}

// Registra um evento (texto já pronto, sem número cru). Deduplica o
// mesmo evento chegando por dois caminhos (groups.update + stub).
function registrar(jid, texto, quando) {
  if (!jid || !String(jid).endsWith('@g.us') || !texto) return false;
  const d = load();
  const g = grupoDe(d, jid);
  if (g.on === false) return false;
  const t = quando || Date.now();
  const repetido = g.eventos.slice(-10).some((e) =>
    e.texto === texto && Math.abs(t - e.t) < 10000);
  if (repetido) return false;
  g.eventos.push({ t, texto });
  if (g.eventos.length > LIMITE) g.eventos = g.eventos.slice(-LIMITE);
  save(d);
  return true;
}

// Aprende nome de quem fala no grupo (só nome + ID, nunca o texto),
// pra conseguir nomear quem depois sai/é removido.
function aprenderNome(jid, ids, nome) {
  const limpo = String(nome || '').trim().slice(0, 40);
  if (!jid || !String(jid).endsWith('@g.us') || !limpo) return;
  const validos = (ids || []).map(normalizarJid).filter(Boolean);
  if (!validos.length) return;
  const d = load();
  const g = grupoDe(d, jid);
  if (g.on === false) return; // x9 desligado: nem nome aprende
  let mudou = false;
  for (const id of validos) {
    if (g.nomes[id] !== limpo) { g.nomes[id] = limpo; mudou = true; }
  }
  const chaves = Object.keys(g.nomes);
  if (chaves.length > 600) {
    for (const k of chaves.slice(0, chaves.length - 600)) delete g.nomes[k];
    mudou = true;
  }
  if (mudou) save(d);
}
function aprenderDoPayload(payload) {
  try {
    for (const msg of (payload && payload.messages) || []) {
      const key = (msg && msg.key) || {};
      if (!key.remoteJid || !key.remoteJid.endsWith('@g.us')) continue;
      if (!msg.pushName) continue;
      aprenderNome(key.remoteJid,
        [key.participant, key.participantAlt], msg.pushName);
    }
  } catch (e) {}
}

function idsDeParticipante(p) {
  if (!p) return [];
  if (typeof p === 'string') return [normalizarJid(p)].filter(Boolean);
  return [p.id, p.lid, p.phoneNumber, p.participantAlt]
    .map(normalizarJid).filter(Boolean);
}

// Nome de uma pessoa: metadata do grupo, nome aprendido, ou genérico.
function nomeDe(jid, alvo, participantes, generico) {
  const ids = idsDeParticipante(alvo);
  if (alvo && typeof alvo === 'object' && (alvo.name || alvo.notify)) {
    return String(alvo.name || alvo.notify).slice(0, 40);
  }
  for (const p of participantes || []) {
    if (mesmoUsuario(ids, idsDeParticipante(p)) && (p.name || p.notify)) {
      return String(p.name || p.notify).slice(0, 40);
    }
  }
  const nomes = grupoDe(load(), jid).nomes;
  for (const id of ids) if (nomes[id]) return nomes[id];
  for (const [id, nome] of Object.entries(nomes)) {
    if (mesmoUsuario(ids, [id])) return nome;
  }
  return generico || 'um membro';
}

async function participantesDe(sock, jid) {
  try {
    const meta = await sock.groupMetadata(jid);
    return (meta && meta.participants) || [];
  } catch (e) { return []; }
}

// group-participants.update: add/remove/promote/demote, com autor.
async function registrarParticipantes(sock, u) {
  try {
    if (!u || !u.id || !Array.isArray(u.participants)) return;
    if (!['add', 'remove', 'promote', 'demote'].includes(u.action)) return;
    if (!ligado(u.id)) return;
    const participantes = await participantesDe(sock, u.id);
    const autorIds = idsDeParticipante(u.author);
    const autor = autorIds.length
      ? nomeDe(u.id, u.author, participantes, 'Alguém') : null;
    for (const part of u.participants) {
      const quem = nomeDe(u.id, part, participantes, 'Um membro');
      const mesmoAutor = autorIds.length &&
        mesmoUsuario(autorIds, idsDeParticipante(part));
      let texto = null;
      if (u.action === 'add') {
        texto = (autor && !mesmoAutor)
          ? '➕ ' + autor + ' adicionou ' + quem + ' ao grupo'
          : '➕ ' + quem + ' entrou no grupo';
      } else if (u.action === 'remove') {
        texto = (autor && !mesmoAutor)
          ? '🚪 ' + autor + ' removeu ' + quem + ' do grupo'
          : '🚪 ' + quem + ' saiu do grupo';
      } else if (u.action === 'promote') {
        texto = (autor && !mesmoAutor)
          ? '👑 ' + autor + ' promoveu ' + quem + ' a ADM'
          : '👑 ' + quem + ' virou ADM do grupo';
      } else if (u.action === 'demote') {
        texto = (autor && !mesmoAutor)
          ? '⬇️ ' + autor + ' tirou o ADM de ' + quem
          : '⬇️ ' + quem + ' perdeu o ADM do grupo';
      }
      if (texto) registrar(u.id, texto);
    }
  } catch (e) { /* x9 nunca derruba o bot */ }
}

// groups.update: nome/descrição/fechar/abrir/restringir/temporárias.
async function registrarGrupos(sock, updates) {
  try {
    for (const u of updates || []) {
      if (!u || !u.id || !String(u.id).endsWith('@g.us')) continue;
      if (!ligado(u.id)) continue;
      const participantes = u.author ? await participantesDe(sock, u.id) : [];
      const autor = u.author
        ? nomeDe(u.id, u.author, participantes, 'Alguém') : 'Alguém';
      if (typeof u.subject === 'string' && u.subject) {
        registrar(u.id, '✏️ ' + autor + ' mudou o nome do grupo pra "' +
          u.subject.slice(0, 60) + '"');
      }
      if (typeof u.desc === 'string') {
        registrar(u.id, '📝 ' + autor + ' mudou a descrição do grupo');
      }
      if (u.announce === true) {
        registrar(u.id, '🔒 ' + autor + ' fechou o grupo (só ADM fala)');
      } else if (u.announce === false) {
        registrar(u.id, '🔓 ' + autor + ' abriu o grupo (todo mundo fala)');
      }
      if (u.restrict === true) {
        registrar(u.id, '🛡️ ' + autor + ' restringiu o grupo (só ADM edita os dados)');
      } else if (u.restrict === false) {
        registrar(u.id, '🛡️ ' + autor + ' liberou a edição dos dados do grupo pra todo mundo');
      }
      if (typeof u.inviteCode === 'string' && u.inviteCode) {
        registrar(u.id, '🔗 ' + autor + ' trocou o link de convite do grupo');
      }
      if (u.ephemeralDuration !== undefined && u.ephemeralDuration !== null) {
        registrar(u.id, '⏳ ' + autor + (Number(u.ephemeralDuration) > 0
          ? ' ligou as mensagens temporárias'
          : ' desligou as mensagens temporárias'));
      }
    }
  } catch (e) { /* x9 nunca derruba o bot */ }
}

// Mensagens de sistema (stub) do grupo: nome/foto/descrição/link/
// fechar/abrir. Participante (entrou/saiu/ADM) fica só no evento
// group-participants.update pra não contar dobrado.
const STUBS = {
  21: 'subject',   // GROUP_CHANGE_SUBJECT
  22: 'icon',      // GROUP_CHANGE_ICON
  23: 'invite',    // GROUP_CHANGE_INVITE_LINK
  24: 'desc',      // GROUP_CHANGE_DESCRIPTION
  25: 'restrict',  // GROUP_CHANGE_RESTRICT
  26: 'announce',  // GROUP_CHANGE_ANNOUNCE
};
async function registrarStubs(sock, payload) {
  try {
    for (const msg of (payload && payload.messages) || []) {
      const key = (msg && msg.key) || {};
      const jid = key.remoteJid;
      if (!jid || !jid.endsWith('@g.us')) continue;
      const tipo = STUBS[msg.messageStubType];
      if (!tipo || !ligado(jid)) continue;
      const params = msg.messageStubParameters || [];
      const participantes = await participantesDe(sock, jid);
      const autorId = key.participant || key.participantAlt;
      const autor = autorId
        ? nomeDe(jid, autorId, participantes, 'Alguém') : 'Alguém';
      let texto = null;
      if (tipo === 'subject') {
        texto = '✏️ ' + autor + ' mudou o nome do grupo' +
          (params[0] ? ' pra "' + String(params[0]).slice(0, 60) + '"' : '');
      } else if (tipo === 'icon') {
        texto = '🖼️ ' + autor + ' mudou a foto do grupo';
      } else if (tipo === 'invite') {
        texto = '🔗 ' + autor + ' trocou o link de convite do grupo';
      } else if (tipo === 'desc') {
        texto = '📝 ' + autor + ' mudou a descrição do grupo';
      } else if (tipo === 'announce') {
        texto = ['true', 'on', '1'].includes(String(params[0]).toLowerCase())
          ? '🔒 ' + autor + ' fechou o grupo (só ADM fala)'
          : '🔓 ' + autor + ' abriu o grupo (todo mundo fala)';
      } else if (tipo === 'restrict') {
        texto = ['true', 'on', '1'].includes(String(params[0]).toLowerCase())
          ? '🛡️ ' + autor + ' restringiu o grupo (só ADM edita os dados)'
          : '🛡️ ' + autor + ' liberou a edição dos dados do grupo pra todo mundo';
      }
      if (texto) registrar(jid, texto);
    }
  } catch (e) { /* x9 nunca derruba o bot */ }
}

function formatarHora(t) {
  try {
    return new Date(t).toLocaleString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: '2-digit', month: '2-digit',
      hour: '2-digit', minute: '2-digit',
    }).replace(',', '');
  } catch (e) { return ''; }
}

module.exports = {
  LIMITE,
  ligado,
  setLigado,
  eventos,
  limpar,
  registrar,
  aprenderNome,
  aprenderDoPayload,
  registrarParticipantes,
  registrarGrupos,
  registrarStubs,
  formatarHora,
};
