// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Identidade de quem mandou a mensagem.
//
// BUG QUE ISSO CORRIGE: o WhatsApp está migrando os IDs pra LID e,
// em grupo, o msg.key.participant às vezes vem vazio (o ID real vem
// em participantAlt / remoteJidAlt). O código antigo fazia
// participant || remoteJid — e em grupo o remoteJid é o JID DO GRUPO.
// Resultado: o XP de todo mundo caía na "conta" do grupo, uma pessoa
// subia de nível e o menu mostrava esse nível pra todo mundo.
//
// Regras aqui:
// - Procura o remetente em participant, participantAlt e
//   remoteJidAlt (nessa ordem de preferência de campo), preferindo
//   um JID de telefone (@s.whatsapp.net) quando houver um, porque é
//   ele que bate com VIP/dono/número exibido. Sem telefone, usa o
//   primeiro ID válido (ex: @lid) — ainda é uma pessoa só.
// - Mensagem própria (fromMe): o remetente é o próprio bot
//   (sock.user.id), nunca o chat onde ela foi mandada.
// - Em conversa privada, o remoteJid é a própria pessoa: vale.
// - NUNCA devolve JID de grupo (@g.us), broadcast ou newsletter
//   como se fosse usuário. Se não der pra saber quem mandou,
//   devolve null — e quem chama simplesmente não credita XP
//   naquela mensagem, em vez de creditar pra todo mundo junto.
// - Remove o sufixo de dispositivo (:12) pra mesma pessoa não
//   virar duas contas.

function normalizarJid(jid) {
  if (!jid || typeof jid !== 'string') return null;
  const limpo = jid.trim();
  if (!limpo) return null;
  const arroba = limpo.lastIndexOf('@');
  if (arroba <= 0) return null;
  const usuario = limpo.slice(0, arroba).split(':')[0].replace(/[^0-9]/g, '');
  const dominio = limpo.slice(arroba + 1).toLowerCase();
  if (!usuario) return null;
  if (dominio === 'g.us' || dominio === 'broadcast' || dominio === 'newsletter') return null;
  if (dominio !== 's.whatsapp.net' && dominio !== 'lid' && dominio !== 'c.us') return null;
  return usuario + '@' + (dominio === 'c.us' ? 's.whatsapp.net' : dominio);
}

function ehTelefone(jid) {
  return !!jid && jid.endsWith('@s.whatsapp.net');
}

function idDoRemetente(msg, sock) {
  if (!msg || !msg.key) return null;
  const key = msg.key;
  if (key.fromMe) {
    const bot = normalizarJid(sock && sock.user && sock.user.id)
      || normalizarJid(key.participant)
      || normalizarJid(key.participantAlt);
    if (bot) return bot;
    // Sem sock e sem participant: em PV consigo mesmo o remoteJid
    // é o próprio número; em grupo não dá pra saber, devolve null.
    return normalizarJid(key.remoteJid);
  }
  const candidatos = [key.participant, key.participantAlt, key.remoteJidAlt]
    .map(normalizarJid)
    .filter(Boolean);
  // PV: o remoteJid é a pessoa (em grupo ele é @g.us e o
  // normalizarJid já descarta, então pode entrar na lista).
  const doChat = normalizarJid(key.remoteJid);
  if (doChat) candidatos.push(doChat);
  if (!candidatos.length) return null;
  return candidatos.find(ehTelefone) || candidatos[0];
}

function digitosDe(id) {
  const normal = normalizarJid(id);
  return normal ? normal.split('@')[0] : '';
}

// Chave canonica de numero brasileiro: tira o DDI 55 e o nono
// digito, sobrando DDD + 8 digitos. Assim o mesmo numero bate com
// ou sem 55 e com ou sem o 9 na frente (formatos que o WhatsApp
// mistura entre JID, mencao e .env).
function chaveNumero(digitos) {
  let d = String(digitos || '').replace(/[^0-9]/g, '');
  if ((d.length === 12 || d.length === 13) && d.startsWith('55')) d = d.slice(2);
  if (d.length === 11 && d[2] === '9') d = d.slice(0, 2) + d.slice(3);
  return d;
}
// Mesmo numero? Compara a chave canonica (DDD+8) e, como reserva,
// os ultimos 10/11 digitos. LID (ID longo) so bate exato, nunca
// confunde com telefone.
function mesmoNumeroDigitos(a, b) {
  const x = String(a || '').replace(/[^0-9]/g, '');
  const y = String(b || '').replace(/[^0-9]/g, '');
  if (!x || !y) return false;
  if (x === y) return true;
  const cx = chaveNumero(x), cy = chaveNumero(y);
  if (cx.length === 10 && cx === cy) return true;
  if (x.length >= 10 && y.length >= 10 && x.slice(-10) === y.slice(-10)) return true;
  return false;
}

// Todos os IDs conhecidos de quem mandou a mensagem (telefone
// e/ou LID): participant, participantAlt e remoteJidAlt.
function idsDoRemetente(msg, sock) {
  const ids = new Set();
  const principal = idDoRemetente(msg, sock);
  if (principal) ids.add(principal);
  const key = (msg && msg.key) || {};
  for (const campo of [key.participant, key.participantAlt, key.remoteJidAlt]) {
    const n = normalizarJid(campo);
    if (n) ids.add(n);
  }
  if (!key.fromMe) {
    const doChat = normalizarJid(key.remoteJid);
    if (doChat) ids.add(doChat);
  }
  return [...ids];
}
// Mesma pessoa? LID so bate exato; telefone bate com/sem 55 e
// com/sem nono digito. Comparar so digitos de um ID unico foi o
// bug da eleicao: convite salvo como LID, escolha vindo como
// telefone (ou o contrario) e o convidado era recusado.
function mesmoUsuario(idsA, idsB) {
  for (const a of idsA || []) {
    const na = normalizarJid(a);
    if (!na) continue;
    for (const b of idsB || []) {
      const nb = normalizarJid(b);
      if (!nb) continue;
      if (na === nb) return true;
      if (ehTelefone(na) && ehTelefone(nb)
        && mesmoNumeroDigitos(digitosDe(na), digitosDe(nb))) return true;
    }
  }
  return false;
}
// Expande IDs com o par LID<->telefone ja aprendido de mensagens
// reais (mesmo arquivo do AFK) e aprende pares novos da lista.
function expandirIds(ids) {
  const saida = new Set((ids || []).map(normalizarJid).filter(Boolean));
  try {
    const db = require('./db');
    const alias = db.read('afk-alias.json', {});
    const telefone = [...saida].find(ehTelefone);
    const lid = [...saida].find(i => i.endsWith('@lid'));
    if (telefone && lid && (alias[lid] !== telefone || alias[telefone] !== lid)) {
      alias[lid] = telefone; alias[telefone] = lid;
      try { db.write('afk-alias.json', alias); } catch (e) {}
    }
    for (const id of [...saida]) {
      const par = normalizarJid(alias[id]);
      if (par) saida.add(par);
    }
  } catch (e) { /* sem alias, valem os IDs da mensagem */ }
  return [...saida];
}

module.exports = { idDoRemetente, normalizarJid, digitosDe, chaveNumero, mesmoNumeroDigitos, idsDoRemetente, mesmoUsuario, expandirIds };
