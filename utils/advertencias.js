// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Advertências do grupo ($adv): 3 advertências = banido na hora.
// Antes o $adv só contava e mandava "fala com um ADM" na terceira,
// sem banir ninguém, sem proteger ADM/dono/bot e salvando a pessoa
// pelo ID cru da menção (LID de um lado, telefone do outro = duas
// fichas pra mesma pessoa). Agora a ficha é uma só por pessoa
// (resolve LID/telefone pelos participantes), ADM/dono/bot são
// protegidos, a terceira remove do grupo (bot precisa ser ADM;
// sem ADM, avisa e a contagem fica) e tudo entra no $x9.
// Persistência: database/advertencias.json, formato antigo
// { "grupoJid:pessoaJid": [{motivo,data,por}] } — ficha antiga
// continua valendo, achada por qualquer forma do ID.
const db = require('./db');
const { normalizarJid, mesmoUsuario, expandirIds } = require('./identidade');

const ARQUIVO = 'advertencias.json';
const LIMITE = 3;

function load() {
  const d = db.read(ARQUIVO, {});
  return (d && typeof d === 'object' && !Array.isArray(d)) ? d : {};
}
function save(d) { db.write(ARQUIVO, d); }

function idsDeParticipante(p) {
  if (!p) return [];
  if (typeof p === 'string') return [normalizarJid(p)].filter(Boolean);
  return [p.id, p.lid, p.phoneNumber, p.participantAlt]
    .map(normalizarJid).filter(Boolean);
}

// Todas as chaves do grupo que são da mesma pessoa (qualquer forma
// do ID: telefone com/sem 55/9, LID aprendido).
function chavesDaPessoa(all, jid, ids) {
  const expandidos = expandirIds(ids);
  return Object.keys(all).filter((k) => {
    if (!k.startsWith(jid + ':')) return false;
    return mesmoUsuario(expandidos, [k.slice(jid.length + 1)]);
  });
}

// Ficha consolidada da pessoa no grupo (junta fichas duplicadas
// antigas numa só, na chave preferida: telefone se houver).
function ficha(all, jid, ids) {
  const chaves = chavesDaPessoa(all, jid, ids);
  const lista = [];
  for (const k of chaves) {
    if (Array.isArray(all[k])) lista.push(...all[k]);
  }
  const preferida = expandirIds(ids).find((i) => i.endsWith('@s.whatsapp.net'))
    || expandirIds(ids)[0];
  return { chaves, lista, chave: preferida ? jid + ':' + preferida : null };
}

function gravarFicha(all, f) {
  for (const k of f.chaves) delete all[k];
  if (f.chave && f.lista.length) all[f.chave] = f.lista;
}

function listarGrupo(jid) {
  const all = load();
  const porPessoa = new Map();
  for (const [k, v] of Object.entries(all)) {
    if (!k.startsWith(jid + ':') || !Array.isArray(v) || !v.length) continue;
    const id = k.slice(jid.length + 1);
    let achou = null;
    for (const item of porPessoa.values()) {
      if (mesmoUsuario(expandirIds([id]), item.ids)) { achou = item; break; }
    }
    if (achou) { achou.lista.push(...v); achou.ids.push(id); }
    else porPessoa.set(k, { ids: [id], lista: [...v] });
  }
  return [...porPessoa.values()]
    .sort((a, b) => b.lista.length - a.lista.length);
}

// Nome pra exibir: nome do participante, nome aprendido no x9, ou
// menção de verdade (@dígitos + mentions mostra o nome no WhatsApp).
function exibicao(jid, ids, participantes) {
  for (const p of participantes || []) {
    if (mesmoUsuario(expandirIds(ids), idsDeParticipante(p)) && (p.notify || p.name)) {
      return { texto: String(p.notify || p.name).slice(0, 40), mentions: [] };
    }
  }
  try {
    const nomes = (db.read('x9.json', {}) || {}).grupos?.[jid]?.nomes || {};
    for (const [id, nome] of Object.entries(nomes)) {
      if (nome && mesmoUsuario(expandirIds(ids), [id])) {
        return { texto: String(nome).slice(0, 40), mentions: [] };
      }
    }
  } catch (e) { /* sem nome aprendido: menção */ }
  const jidPessoa = expandirIds(ids).find((i) => i.endsWith('@s.whatsapp.net'))
    || expandirIds(ids)[0];
  if (!jidPessoa) return { texto: 'um membro', mentions: [] };
  return { texto: '@' + jidPessoa.split('@')[0], mentions: [jidPessoa] };
}

module.exports = {
  ARQUIVO, LIMITE, load, save, idsDeParticipante,
  chavesDaPessoa, ficha, gravarFicha, listarGrupo, exibicao,
};
