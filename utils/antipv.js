// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Anti-PV ($antipv): ligado pelo dono, quem mandar mensagem ou
// comando no PV do bot recebe o aviso de proibido e é bloqueado
// no WhatsApp (updateBlockStatus). Isentos: o dono (os dois
// números do .env e mensagem do próprio número do bot), dono
// extra ($adddono) e VIP BOT/premium — quem paga VIP pode falar
// no PV. Grupo nunca é afetado; mensagem de sistema/protocolo
// também não. Config e lista de bloqueados em
// database/antipv.json (sobrevive a atualização, fora do zip).
const db = require('./db');
const config = require('../config');
const { idDoRemetente, normalizarJid, mesmoNumeroDigitos } = require('./identidade');

const ARQUIVO = 'antipv.json';
// Tipos que não são conversa de verdade: evento interno do
// WhatsApp não pode bloquear ninguém.
const IGNORAR = new Set([
  'protocolMessage', 'senderKeyDistributionMessage', 'reactionMessage',
  'pollUpdateMessage', 'keepInChatMessage', 'pinInChatMessage',
]);

function dados() {
  const d = db.read(ARQUIVO, { on: false, mensagem: '', bloqueados: [] });
  if (!d || typeof d !== 'object') return { on: false, mensagem: '', bloqueados: [] };
  if (!Array.isArray(d.bloqueados)) d.bloqueados = [];
  if (typeof d.mensagem !== 'string') d.mensagem = '';
  d.on = !!d.on;
  return d;
}
function salvar(d) { db.write(ARQUIVO, d); }
function configAtual() { const d = dados(); return { on: d.on, mensagem: d.mensagem, totalBloqueados: d.bloqueados.length }; }
function setOn(v) { const d = dados(); d.on = !!v; salvar(d); return d.on; }
function setMensagem(texto) { const d = dados(); d.mensagem = String(texto || '').slice(0, 1000); salvar(d); return d.mensagem; }
function listaBloqueados() { return dados().bloqueados.slice(); }

function mensagemPadrao() {
  return '╭━━━『 🚫 PV PROIBIDO 』━━━╮\n' +
    '┃ Salve, @nome!\n' +
    '┃ O dono proibiu conversa no PV do {bot}.\n' +
    '┃ Usa o bot nos grupos, beleza? 👊\n' +
    '╰━━━━━━━━━━━━━━╯\n\n' +
    'Você vai ser bloqueado agora. 🚫';
}
// Monta o aviso final: mensagem do dono (se ele mudou) ou a
// padrão, com @nome/{nome} e @bot/{bot} trocados. O nome do bot
// é o atual ($mudarnome), lido na hora de enviar.
function montarMensagem(nome) {
  const d = dados();
  const base = d.mensagem && d.mensagem.trim() ? d.mensagem : mensagemPadrao();
  return base
    .replaceAll('@nome', nome || 'amigo')
    .replaceAll('{nome}', nome || 'amigo')
    .replaceAll('@bot', config.botName || 'M4 BOT')
    .replaceAll('{bot}', config.botName || 'M4 BOT');
}

function digitos(s) { return String(s || '').split(':')[0].split('@')[0].replace(/[^0-9]/g, ''); }
function jaBloqueado(d, sender) {
  const alvo = digitos(sender);
  return d.bloqueados.some(b => b && mesmoNumeroDigitos(digitos(b.jid || b.numero), alvo));
}

// Processa uma mensagem recebida. Retorna true se barrou (aviso +
// bloqueio), e aí o index para por aqui: comando não executa.
async function processar(sock, msg) {
  if (!msg || !msg.key || !msg.message) return false;
  if (msg.key.fromMe) return false; // próprio número do bot/dono
  const jid = msg.key.remoteJid || '';
  // Só PV de pessoa: grupo, broadcast/status e newsletter fora.
  if (!jid.endsWith('@s.whatsapp.net') && !jid.endsWith('@lid') && !jid.endsWith('@c.us')) return false;
  const tipos = Object.keys(msg.message);
  if (!tipos.length || tipos.every(t => IGNORAR.has(t))) return false;
  const d = dados();
  if (!d.on) return false;
  const sender = idDoRemetente(msg, sock) || normalizarJid(jid);
  if (!sender) return false;
  // Isentos: dono (ehDono cobre .env, próprio número e $adddono)
  // e VIP BOT/premium.
  try { if (require('./grupo').ehDono(msg, sock)) return false; } catch (e) {}
  try { if (require('./premium').isPremium(sender)) return false; } catch (e) {}
  const alvo = normalizarJid(sender) || sender;
  const repetido = jaBloqueado(d, alvo);
  if (!repetido) {
    // Aviso UMA vez, antes de bloquear.
    try { await sock.sendMessage(jid, { text: montarMensagem(msg.pushName) }, { quoted: msg }); } catch (e) {}
  }
  let bloqueou = false;
  try {
    if (typeof sock.updateBlockStatus === 'function') {
      await sock.updateBlockStatus(alvo, 'block');
      bloqueou = true;
    }
  } catch (e) {
    console.log('Erro anti-PV ao bloquear:', e && e.message ? e.message : e);
  }
  if (!repetido) {
    d.bloqueados.push({
      jid: alvo,
      numero: digitos(alvo),
      nome: msg.pushName || '',
      quando: new Date().toISOString(),
      bloqueou,
    });
    salvar(d);
  }
  return true;
}

// Desbloqueia pelo número (aceita curto com DDD, completa o 55).
async function desbloquear(sock, bruto) {
  let numero = String(bruto || '').replace(/[^0-9]/g, '');
  if (numero.length === 10 || numero.length === 11) numero = '55' + numero;
  if (numero.length < 12 || numero.length > 15) return { ok: false, motivo: 'numero' };
  const jid = numero + '@s.whatsapp.net';
  try {
    if (typeof sock.updateBlockStatus === 'function') await sock.updateBlockStatus(jid, 'unblock');
  } catch (e) {
    return { ok: false, motivo: 'erro', erro: e && e.message ? e.message : String(e) };
  }
  const d = dados();
  const antes = d.bloqueados.length;
  d.bloqueados = d.bloqueados.filter(b => !mesmoNumeroDigitos(digitos(b && (b.jid || b.numero)), numero));
  salvar(d);
  return { ok: true, numero, saiuDaLista: antes - d.bloqueados.length };
}

module.exports = {
  config: configAtual, setOn, setMensagem, listaBloqueados,
  mensagemPadrao, montarMensagem, processar, desbloquear,
};
