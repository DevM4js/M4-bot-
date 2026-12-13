// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menção de verdade nas interações: o texto leva @<dígitos> e o
// array mentions leva o JID, pro WhatsApp mostrar o NOME da pessoa
// em vez do número cru (principalmente LID, que é um ID longo).
// Se a pessoa marcada vier como @lid, procura o telefone dela nos
// participantes do grupo (phoneNumber) e menciona pelo telefone.
const { normalizarJid, digitosDe } = require('./identidade');

function contextInfoDe(msg) {
  const m = (msg && msg.message) || {};
  for (const chave of Object.keys(m)) {
    const parte = m[chave];
    if (parte && typeof parte === 'object' && parte.contextInfo) return parte.contextInfo;
  }
  return {};
}

// JID de quem foi marcado (ou de quem escreveu a mensagem citada).
function jidMarcado(msg) {
  const ctx = contextInfoDe(msg);
  const lista = Array.isArray(ctx.mentionedJid) ? ctx.mentionedJid : [];
  for (const j of lista) {
    const n = normalizarJid(j);
    if (n) return n;
  }
  return normalizarJid(ctx.participant);
}

// Resolve LID -> telefone usando os participantes do grupo.
// Sem grupo/telefone, devolve o próprio JID (a menção pelo LID
// também faz o WhatsApp mostrar o nome).
async function resolverJidPessoa(sock, msg, jid) {
  const alvo = normalizarJid(jid);
  if (!alvo || alvo.endsWith('@s.whatsapp.net')) return alvo;
  const chat = msg && msg.key && msg.key.remoteJid;
  if (!chat || !chat.endsWith('@g.us') || !sock) return alvo;
  try {
    const { metadata } = require('./grupo');
    const meta = await Promise.race([
      metadata(sock, chat),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 6000)),
    ]);
    const digitos = digitosDe(alvo);
    const part = ((meta && meta.participants) || []).find(p =>
      [p.id, p.lid, p.participantAlt, p.phoneNumber].some(x => x && digitosDe(x) === digitos));
    if (part) {
      const tel = [part.phoneNumber, part.id, part.participantAlt]
        .map(normalizarJid).find(x => x && x.endsWith('@s.whatsapp.net'));
      if (tel) return tel;
    }
  } catch (e) { /* sem metadata: menciona pelo LID mesmo */ }
  return alvo;
}

// Alvo de uma interação: { texto: '@5511...' ou nome digitado,
// mentions: [jid] ou [], temAlvo: bool }
async function resolverAlvo(sock, msg, args, padrao) {
  const marcado = jidMarcado(msg);
  if (marcado) {
    const jid = await resolverJidPessoa(sock, msg, marcado);
    return { texto: '@' + digitosDe(jid), mentions: [jid], jid, temAlvo: true };
  }
  const digitado = (args || []).join(' ').trim();
  if (digitado) return { texto: digitado, mentions: [], jid: null, temAlvo: true };
  return { texto: padrao || '', mentions: [], jid: null, temAlvo: false };
}

module.exports = { contextInfoDe, jidMarcado, resolverJidPessoa, resolverAlvo };
