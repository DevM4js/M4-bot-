// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Mute 1 e Mute 2 por grupo (database/mutes.json, runtime):
// - mute1 (normal): tudo que a pessoa mandar no grupo o bot apaga
//   na hora. Aviso curto só na primeira vez, sem floodar.
// - mute2 (pesado): se a pessoa mandar qualquer coisa no grupo, o
//   bot BANE (remove) ela do grupo.
// - $unmute1 / $unmute2 tiram o mute; $mutados lista quem está.
// Só ADM do grupo ou dono usa. Não muta ADM nem dono. Se o bot
// não for ADM do grupo, ele avisa que precisa ser ADM pra apagar
// mensagem (mute1) e pra banir (mute2) — o mute fica registrado
// mesmo assim e passa a valer quando o bot virar ADM.
// Identidade LID/telefone resolvida: a pessoa é guardada pelo
// telefone quando dá, e a conferência aceita LID ou telefone.
const db = require('./db');
const grupo = require('./grupo');
const config = require('../config');
const { responder } = require('./header');
const { idDoRemetente, normalizarJid, digitosDe, mesmoNumeroDigitos } = require('./identidade');
const { jidMarcado, resolverJidPessoa } = require('./mencao');

const ARQUIVO = 'mutes.json';
// Aviso de mute2 que falhou (bot sem ADM): no máximo 1 por minuto
// por pessoa/grupo, pra não floodar o grupo a cada mensagem dela.
const ultimoAvisoMute2 = new Map();

function ler() {
  const d = db.read(ARQUIVO, {});
  return (d && typeof d === 'object') ? d : {};
}
function grupoMutes(d, gid) {
  if (!d[gid] || typeof d[gid] !== 'object') d[gid] = {};
  if (!d[gid].mute1 || typeof d[gid].mute1 !== 'object') d[gid].mute1 = {};
  if (!d[gid].mute2 || typeof d[gid].mute2 !== 'object') d[gid].mute2 = {};
  return d[gid];
}
function listar(gid) {
  const d = ler();
  const g = d[gid] || {};
  return { mute1: g.mute1 || {}, mute2: g.mute2 || {} };
}
function aplicar(gid, tipo, jid, porJid) {
  const d = ler();
  const g = grupoMutes(d, gid);
  g[tipo][digitosDe(jid)] = { jid, por: porJid || '', em: Date.now(), avisado: false };
  db.write(ARQUIVO, d);
}
function remover(gid, tipo, jid) {
  const d = ler();
  const g = grupoMutes(d, gid);
  const alvo = digitosDe(jid);
  let tirou = false;
  for (const chave of Object.keys(g[tipo])) {
    if (mesmoNumeroDigitos(chave, alvo)) { delete g[tipo][chave]; tirou = true; }
  }
  if (tirou) db.write(ARQUIVO, d);
  return tirou;
}
function marcarAvisado(gid, tipo, chave) {
  const d = ler();
  const g = grupoMutes(d, gid);
  if (g[tipo][chave]) { g[tipo][chave].avisado = true; db.write(ARQUIVO, d); }
}
// Acha a entrada de mute de quem mandou a mensagem, aceitando o
// remetente como LID ou telefone (participant/participantAlt).
function entradaDe(gid, tipo, msg, sock) {
  const lista = listar(gid)[tipo];
  const chaves = Object.keys(lista);
  if (!chaves.length) return null;
  const candidatos = [msg.key.participant, msg.key.participantAlt, msg.key.remoteJidAlt, idDoRemetente(msg, sock)]
    .map(normalizarJid).filter(Boolean).map(digitosDe);
  for (const chave of chaves) {
    if (candidatos.some(c => mesmoNumeroDigitos(c, chave))) return { chave, ...lista[chave] };
  }
  return null;
}

// Hook de toda mensagem de grupo (index.js). Devolve true se a
// mensagem foi tratada pelo mute (apagada/banida): aí ela não
// continua pra comando nenhum.
async function processar(sock, msg) {
  const gid = msg && msg.key && msg.key.remoteJid;
  if (!gid || !gid.endsWith('@g.us') || msg.key.fromMe) return false;
  const m2 = entradaDe(gid, 'mute2', msg, sock);
  const m1 = m2 ? null : entradaDe(gid, 'mute1', msg, sock);
  const entrada = m2 || m1;
  if (!entrada) return false;
  const tipo = m2 ? 'mute2' : 'mute1';
  const sender = idDoRemetente(msg, sock) || entrada.jid;
  // ADM e dono nunca sofrem mute (ex.: pessoa foi promovida depois).
  if (grupo.ehDono(msg, sock)) return false;
  if (sender && await grupo.ehAdmin(sock, gid, sender)) return false;
  const botAdmin = await grupo.botEhAdmin(sock, gid);
  const mencao = '@' + digitosDe(entrada.jid || sender);
  if (tipo === 'mute1') {
    let apagou = false;
    if (botAdmin) {
      try { await sock.sendMessage(gid, { delete: msg.key }); apagou = true; } catch (e) { /* sem apagar: aviso abaixo */ }
    }
    if (!entrada.avisado) {
      marcarAvisado(gid, 'mute1', entrada.chave);
      const texto = apagou
        ? `🔇 ${mencao}, você está no *mute1*: suas mensagens aqui serão apagadas. Fala com um ADM pra sair do mute.`
        : `🔇 ${mencao}, você está no *mute1*.\n⚠️ Preciso ser ADM do grupo pra apagar as mensagens de quem está no mute.`;
      try { await sock.sendMessage(gid, { text: texto, mentions: [entrada.jid || sender] }); } catch (e) {}
    }
    return true;
  }
  // mute2: mandou qualquer coisa, é banido do grupo.
  if (botAdmin) {
    try { await sock.sendMessage(gid, { delete: msg.key }); } catch (e) {}
    // Remove pelo JID que o grupo conhece (participant da mensagem).
    const alvoRemover = normalizarJid(msg.key.participant) || entrada.jid || sender;
    try {
      await sock.groupParticipantsUpdate(gid, [alvoRemover], 'remove');
      remover(gid, 'mute2', entrada.jid || sender);
      try { await sock.sendMessage(gid, { text: `🚫 ${mencao} estava no *mute2*, mandou mensagem e foi banido do grupo!`, mentions: [entrada.jid || sender] }); } catch (e) {}
      return true;
    } catch (e) { /* caiu pra aviso de falha abaixo */ }
  }
  const chaveAviso = gid + ':' + entrada.chave;
  if (Date.now() - (ultimoAvisoMute2.get(chaveAviso) || 0) >= 60000) {
    ultimoAvisoMute2.set(chaveAviso, Date.now());
    try {
      await sock.sendMessage(gid, {
        text: `🚫 ${mencao}, você está no *mute2*: era pra ser banido ao mandar mensagem.\n⚠️ Preciso ser ADM do grupo pra banir.`,
        mentions: [entrada.jid || sender],
      });
    } catch (e) {}
  }
  return true;
}

// Comando $mute1/$mute2/$unmute1/$unmute2 (só ADM ou dono).
function comandoMute(tipo, tirar) {
  return async function run(sock, msg, args) {
    const gid = msg.key.remoteJid;
    const p = config.prefix || '$';
    const nomeCmd = (tirar ? 'un' : '') + tipo;
    if (!gid.endsWith('@g.us')) { await responder(sock, gid, msg, 'Use dentro de um grupo.'); return; }
    if (!await grupo.podeAdmin(sock, msg)) {
      await responder(sock, gid, msg, '🛡️ Só ADM do grupo ou o dono pode usar o ' + p + nomeCmd + '.');
      return;
    }
    const marcado = jidMarcado(msg);
    if (!marcado) {
      await responder(sock, gid, msg, 'Use: ' + p + nomeCmd + ' @pessoa\nOu responde uma mensagem da pessoa com ' + p + nomeCmd + '.');
      return;
    }
    const alvo = await resolverJidPessoa(sock, msg, marcado);
    const mencao = '@' + digitosDe(alvo);
    const opcoes = { mentions: [alvo] };
    if (tirar) {
      if (remover(gid, tipo, alvo)) {
        await sock.sendMessage(gid, { text: `🔊 ${mencao} saiu do *${tipo}*! Pode falar de novo.`, ...opcoes }, { quoted: msg });
      } else {
        await sock.sendMessage(gid, { text: `ℹ️ ${mencao} não estava no *${tipo}*.`, ...opcoes }, { quoted: msg });
      }
      return;
    }
    const botJid = normalizarJid(sock && sock.user && sock.user.id);
    if (botJid && mesmoNumeroDigitos(digitosDe(alvo), digitosDe(botJid))) {
      await responder(sock, gid, msg, '😅 Não dá pra mutar o próprio bot, né?');
      return;
    }
    if (grupo.ehDono({ key: { remoteJid: gid, participant: alvo } }, sock)) {
      await responder(sock, gid, msg, '👑 Não dá pra mutar o dono do bot!');
      return;
    }
    if (await grupo.ehAdmin(sock, gid, alvo)) {
      await sock.sendMessage(gid, { text: `🛡️ ${mencao} é ADM do grupo, não dá pra mutar ADM.`, ...opcoes }, { quoted: msg });
      return;
    }
    aplicar(gid, tipo, alvo, idDoRemetente(msg, sock) || '');
    const botAdmin = await grupo.botEhAdmin(sock, gid);
    let texto = tipo === 'mute1'
      ? `🔇 ${mencao} entrou no *mute1*: tudo que mandar aqui eu apago.\nPra tirar: ${p}unmute1 @pessoa`
      : `🚫 ${mencao} entrou no *mute2*: se mandar qualquer coisa aqui, é banido do grupo!\nPra tirar: ${p}unmute2 @pessoa`;
    if (!botAdmin) {
      texto += tipo === 'mute1'
        ? '\n⚠️ Mas eu preciso ser ADM do grupo pra apagar as mensagens dela.'
        : '\n⚠️ Mas eu preciso ser ADM do grupo pra banir.';
    }
    await sock.sendMessage(gid, { text: texto, ...opcoes }, { quoted: msg });
  };
}

// Comando $mutados: lista quem está no mute1 e no mute2.
async function comandoMutados(sock, msg) {
  const gid = msg.key.remoteJid;
  const p = config.prefix || '$';
  if (!gid.endsWith('@g.us')) { await responder(sock, gid, msg, 'Use dentro de um grupo.'); return; }
  if (!await grupo.podeAdmin(sock, msg)) {
    await responder(sock, gid, msg, '🛡️ Só ADM do grupo ou o dono pode ver os mutados.');
    return;
  }
  const { mute1, mute2 } = listar(gid);
  const linhas1 = Object.values(mute1);
  const linhas2 = Object.values(mute2);
  if (!linhas1.length && !linhas2.length) {
    await responder(sock, gid, msg, '🔊 Ninguém mutado neste grupo. Todo mundo livre!');
    return;
  }
  const mentions = [];
  const montar = (lista) => lista.map(e => { mentions.push(e.jid); return '• @' + digitosDe(e.jid); }).join('\n');
  let texto = '🔇 *MUTADOS DO GRUPO*\n━━━━━━━━━━━━━━━';
  if (linhas1.length) texto += '\n\n🔇 *Mute1* (mensagem apagada)\n' + montar(linhas1);
  if (linhas2.length) texto += '\n\n🚫 *Mute2* (mandou, é banido)\n' + montar(linhas2);
  texto += '\n\nPra tirar: ' + p + 'unmute1 @pessoa ou ' + p + 'unmute2 @pessoa';
  await sock.sendMessage(gid, { text: texto, mentions }, { quoted: msg });
}

module.exports = { processar, comandoMute, comandoMutados, listar, aplicar, remover };
