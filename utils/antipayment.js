// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Anti-payment: defesa contra o flood invisível de pagamento.
// É uma solicitação de pagamento (requestPaymentMessage e tipos
// afins) que marca o grupo inteiro escondido: no celular do ADM
// ela nem aparece direito e não dá pra apagar na mão, então o
// pessoal usa pra divulgar grupo floodando.
// O bot enxerga a mensagem CRUA (o tipo dela chega pra ele mesmo
// escondida na tela), então detecta, apaga na hora e bane quem
// mandou (precisa ser ADM do grupo). Também pega menção em massa
// escondida (marca geral sem aparecer no texto), que é o mesmo
// truque em outro tipo de mensagem.
// Ligado por padrão em todo grupo; $antipayment off desliga
// naquele grupo (só ADM ou dono). ADM do grupo e dono do bot são
// isentos. Isto é só defesa: nada aqui manda flood nenhum.
const db = require('./db');
const grupo = require('./grupo');
const { desembrulhar } = require('./midia');

// Tipos de mensagem da família pagamento do WhatsApp.
const TIPOS_PAYMENT = [
  'requestPaymentMessage',
  'sendPaymentMessage',
  'declinePaymentRequestMessage',
  'cancelPaymentRequestMessage',
  'paymentInviteMessage',
];
// Menção escondida em massa: marcar esse tanto de gente sem os
// @ aparecerem no texto é o truque do flood invisível.
const LIMITE_MENCAO_ESCONDIDA = 20;
const avisos = new Map();

// Ligado por padrão: só desliga se o ADM desligar de propósito
// naquele grupo (fica salvo false em database/antipayment.json).
function ligado(jid) {
  const d = db.read('antipayment.json', {});
  return !(d && d[jid] === false);
}
function setLigado(jid, on) {
  const d = db.read('antipayment.json', {});
  if (on) delete d[jid]; else d[jid] = false;
  db.write('antipayment.json', d);
}
// Procura tipo payment na mensagem desembrulhada, descendo alguns
// níveis (embrulho novo não escapa), mas NUNCA dentro da mensagem
// citada: responder/citar um payment não é flood de ninguém.
function acharPayment(valor, nivel) {
  if (!valor || typeof valor !== 'object' || nivel > 4) return null;
  for (const chave of TIPOS_PAYMENT) {
    if (valor[chave]) return chave;
  }
  for (const [chave, filho] of Object.entries(valor)) {
    if (chave === 'quotedMessage' || chave === 'contextInfo') continue;
    const achou = acharPayment(filho, nivel + 1);
    if (achou) return achou;
  }
  return null;
}
function contextos(m) {
  const lista = [];
  for (const valor of Object.values(m || {})) {
    if (valor && typeof valor === 'object' && valor.contextInfo) lista.push(valor.contextInfo);
  }
  return lista;
}
function textoVisivel(m) {
  return String(
    m.conversation ||
    m.extendedTextMessage?.text ||
    m.imageMessage?.caption ||
    m.videoMessage?.caption ||
    m.documentMessage?.caption ||
    ''
  );
}
// Detecta o flood na mensagem crua. Devolve null se for mensagem
// normal, ou { tipo, mencoes } se for payment/menção escondida.
function detectar(msg) {
  const m = desembrulhar(msg && msg.message);
  if (!m || !Object.keys(m).length) return null;
  const payment = acharPayment(m, 0);
  let mencoes = 0;
  let naoJid = 0;
  for (const ctx of contextos(m)) {
    if (Array.isArray(ctx.mentionedJid)) mencoes = Math.max(mencoes, new Set(ctx.mentionedJid).size);
    if (typeof ctx.nonJidMentions === 'number') naoJid = Math.max(naoJid, ctx.nonJidMentions);
  }
  if (payment) return { tipo: 'payment', detalhe: payment, mencoes };
  // Menção em massa escondida: marcou geral mas os @ não estão
  // no texto que a pessoa vê (marcar visível é uso normal).
  const visiveis = (textoVisivel(m).match(/@\d+/g) || []).length;
  if ((mencoes >= LIMITE_MENCAO_ESCONDIDA && visiveis < mencoes / 2) || naoJid >= LIMITE_MENCAO_ESCONDIDA) {
    return { tipo: 'mencao-escondida', detalhe: 'mentionedJid', mencoes: Math.max(mencoes, naoJid) };
  }
  return null;
}
function podeAvisar(chave) {
  const agora = Date.now();
  if (agora - (avisos.get(chave) || 0) < 60000) return false;
  avisos.set(chave, agora);
  return true;
}
// Roda em toda mensagem de grupo (hook do index.js), antes dos
// outros anti-*. Devolve true se agiu: a mensagem não vira comando.
async function processar(sock, msg) {
  const jid = msg && msg.key && msg.key.remoteJid;
  if (!jid || !jid.endsWith('@g.us') || msg.key.fromMe) return false;
  if (!ligado(jid)) return false;
  const det = detectar(msg);
  if (!det) return false;
  if (grupo.ehDono(msg, sock)) return false;
  const sender = msg.key.participant || jid;
  if (await grupo.ehAdmin(sock, jid, sender)) return false;
  const botAdmin = await grupo.botEhAdmin(sock, jid);
  let apagou = false, removeu = false;
  if (botAdmin) {
    try { await sock.sendMessage(jid, { delete: msg.key }); apagou = true; } catch (e) {}
    try { await sock.groupParticipantsUpdate(jid, [sender], 'remove'); removeu = true; } catch (e) {}
  }
  console.log(`🛡️ Anti-payment: ${det.tipo} (${det.detalhe}) barrado no grupo — apagou=${apagou} removeu=${removeu}`);
  const num = grupo.digitos(sender);
  const motivo = det.tipo === 'payment'
    ? 'flood de pagamento invisível'
    : 'menção em massa escondida';
  if (removeu || podeAvisar(jid + ':' + sender)) {
    let texto = removeu
      ? `🛡️🚫 @${num} foi banido: ${motivo} proibido aqui! (anti-payment)`
      : `🛡️🚫 @${num}, ${motivo} proibido aqui! (anti-payment)`;
    if (!botAdmin) texto += '\n⚠️ Preciso ser ADM do grupo pra apagar esse flood e banir quem manda.';
    try { await sock.sendMessage(jid, { text: texto, mentions: [sender] }); } catch (e) {}
  }
  return true;
}
module.exports = { TIPOS_PAYMENT, LIMITE_MENCAO_ESCONDIDA, ligado, setLigado, detectar, processar };
