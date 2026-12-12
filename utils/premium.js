// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// VIP do M4 BOT em dois niveis:
// - VIP BOT (global): database/premium.json, vale em todos os
//   grupos e no PV. $vipbot/$addvip dao, $tirarvipbot/$tirarvip tiram.
// - VIP GP (por grupo): database/vipgp.json, vale so naquele
//   grupo. $vipgp da, $tirarvipgp tira.
//
// BUG QUE ISSO CORRIGE: a mencao (@pessoa) as vezes vem como LID
// (@lid) e outras como telefone (@s.whatsapp.net). Salvando so o
// formato da mencao, depois a pessoa mandava comando resolvida
// pelo outro formato e o isPremium nao reconhecia — VIP "dado"
// mas sem funcionar. Agora, ao dar/tirar, resolvemos o par
// LID+telefone nos participantes do grupo e salvamos/removemos
// TODOS os formatos conhecidos da pessoa. A conferencia compara
// digitos exatos (LID) e a chave canonica do numero (com/sem 55,
// com/sem nono digito).
const db = require('./db');
const { normalizarJid, digitosDe, mesmoNumeroDigitos } = require('./identidade');

function bate(idSalvo, idAlvo) {
  const a = digitosDe(idSalvo) || String(idSalvo || '').replace(/[^0-9]/g, '');
  const b = digitosDe(idAlvo) || String(idAlvo || '').replace(/[^0-9]/g, '');
  return !!a && !!b && mesmoNumeroDigitos(a, b);
}
function listaGlobal() {
  const d = db.read('premium.json', { premium: [] });
  return Array.isArray(d.premium) ? d.premium : [];
}
function isPremium(id) {
  if (!id) return false;
  return listaGlobal().some(x => bate(x, id));
}
function add(id) { addVarios([id]); }
function addVarios(ids) {
  const d = db.read('premium.json', { premium: [] });
  if (!Array.isArray(d.premium)) d.premium = [];
  for (const id of ids || []) {
    const normal = normalizarJid(id) || id;
    if (normal && !d.premium.some(x => bate(x, normal))) d.premium.push(normal);
  }
  db.write('premium.json', d);
}
function remove(id) { removeVarios([id]); }
function removeVarios(ids) {
  const d = db.read('premium.json', { premium: [] });
  const lista = Array.isArray(d.premium) ? d.premium : [];
  d.premium = lista.filter(x => !(ids || []).some(id => bate(x, id)));
  db.write('premium.json', d);
}
// ---- VIP por grupo ----
function dadosGp() {
  const d = db.read('vipgp.json', { grupos: {} });
  if (!d.grupos || typeof d.grupos !== 'object') d.grupos = {};
  return d;
}
function isVipGp(grupoJid, id) {
  if (!grupoJid || !id) return false;
  const lista = dadosGp().grupos[grupoJid] || [];
  return lista.some(x => bate(x, id));
}
function addVipGp(grupoJid, ids) {
  const d = dadosGp();
  if (!Array.isArray(d.grupos[grupoJid])) d.grupos[grupoJid] = [];
  for (const id of ids || []) {
    const normal = normalizarJid(id) || id;
    if (normal && !d.grupos[grupoJid].some(x => bate(x, normal))) d.grupos[grupoJid].push(normal);
  }
  db.write('vipgp.json', d);
}
function removeVipGp(grupoJid, ids) {
  const d = dadosGp();
  const lista = Array.isArray(d.grupos[grupoJid]) ? d.grupos[grupoJid] : [];
  d.grupos[grupoJid] = lista.filter(x => !(ids || []).some(id => bate(x, id)));
  db.write('vipgp.json', d);
}
// Resolve todos os IDs conhecidos da pessoa marcada: o da mencao
// (LID ou telefone) + o par dele nos participantes do grupo
// (id/lid/phoneNumber). Sem grupo/metadata, devolve so a mencao.
async function idsDaPessoa(sock, grupoJid, alvoJid) {
  const ids = new Set();
  const alvo = normalizarJid(alvoJid);
  if (alvo) ids.add(alvo);
  if (sock && grupoJid && String(grupoJid).endsWith('@g.us')) {
    try {
      const meta = await sock.groupMetadata(grupoJid);
      const d = digitosDe(alvoJid);
      const part = (meta.participants || []).find(p =>
        [p.id, p.lid, p.phoneNumber, p.participantAlt].some(x => x && (x === alvoJid || digitosDe(x) === d)));
      if (part) {
        for (const campo of [part.id, part.lid, part.phoneNumber, part.participantAlt]) {
          const n = normalizarJid(campo);
          if (n) ids.add(n);
        }
      }
    } catch (e) { /* sem metadata: vale so o ID da mencao */ }
  }
  return [...ids];
}
module.exports = { isPremium, add, remove, addVarios, removeVarios, isVipGp, addVipGp, removeVipGp, idsDaPessoa };
