// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $seradm (SÓ o dono de verdade: os dois números do .env ou
// mensagem do próprio número do bot; $adddono NÃO usa, igual ao
// $atualizar): o dono digita no grupo e vira ADM na hora, sem
// precisar marcar a si mesmo no $promover. O bot precisa ser ADM
// do grupo pra conseguir promover.
const { responder, nomeUsuario } = require('../utils/header');
const grupo = require('../utils/grupo');
const config = require('../config');
const {
  normalizarJid,
  idsDoRemetente,
  expandirIds,
  mesmoUsuario,
} = require('../utils/identidade');

// Todos os IDs de um participante (telefone e/ou LID, nos campos
// que o WhatsApp mistura com a migração pra LID).
function idsDoParticipante(p) {
  if (!p) return [];
  return [p.id, p.lid, p.phoneNumber, p.participantAlt]
    .map(normalizarJid)
    .filter(Boolean);
}

function acharParticipante(participantes, ids) {
  const alvo = expandirIds(ids || []);
  if (!alvo.length) return null;
  return (participantes || []).find((p) =>
    mesmoUsuario(alvo, idsDoParticipante(p))) || null;
}

function caixa(titulo, linhas) {
  return '╭━━━『 👑 ' + titulo + ' 』━━━╮\n\n' +
    linhas.join('\n') +
    '\n\n╰━━━『 ☠️ M4 BOT • Vinícius (M4) 』━━━╯';
}

module.exports = {
  name: 'seradm',
  aliases: ['viraradm'],
  description: 'Dono vira ADM do grupo na hora (so dono)',
  async run(sock, msg) {
    const jid = msg.key.remoteJid;
    // Trava forte, igual ao $atualizar: só os dois números do .env
    // ou mensagem do próprio número do bot. Dono extra ($adddono)
    // não se promove sozinho.
    const donoDeVerdade = !!(msg.key && msg.key.fromMe) || grupo.ehDonoEnv(sock, msg);
    if (!donoDeVerdade) {
      await responder(sock, jid, msg, '👑 Só o dono do bot pode usar o $seradm.');
      return;
    }
    if (!jid.endsWith('@g.us')) {
      await responder(sock, jid, msg, caixa('SER ADM', [
        '⚠️ Esse comando é só dentro de um grupo, irmão!',
        'Entra no grupo e digita *$seradm* lá. 🛡️',
      ]));
      return;
    }

    let meta = null;
    try { meta = await sock.groupMetadata(jid); } catch (e) { meta = null; }
    const participantes = (meta && meta.participants) || [];
    if (!participantes.length) {
      await responder(sock, jid, msg, caixa('SER ADM', [
        '😅 Não consegui ler a lista do grupo agora.',
        'Tenta de novo daqui a pouquinho, irmão!',
      ]));
      return;
    }

    // Quem vai virar ADM é quem mandou o comando. Resolve pelos
    // participantes (LID/telefone), nunca pelo número cru.
    // Primeiro quem mandou; só se não achar (ex.: veio só LID e a
    // lista só tem telefone) tenta os números do .env, um de cada
    // vez — juntar os dois acharia o bot em vez do dono.
    let dono = acharParticipante(participantes, idsDoRemetente(msg, sock));
    if (!dono) {
      for (const num of [config.ownerNumber, config.botNumber]) {
        const d = String(num || '').replace(/[^0-9]/g, '');
        if (!d) continue;
        dono = acharParticipante(participantes, [d + '@s.whatsapp.net']);
        if (dono) break;
      }
    }
    if (!dono) {
      await responder(sock, jid, msg, caixa('SER ADM', [
        '😅 Não te achei na lista de participantes desse grupo.',
        'Confere se você entrou com o seu número e tenta de novo!',
      ]));
      return;
    }

    const nome = nomeUsuario(msg);
    if (dono.admin) {
      await responder(sock, jid, msg, caixa('SER ADM', [
        '👑 Calma, ' + nome + ': você já é ADM desse grupo!',
        'Nada pra fazer por aqui. 🛡️',
      ]));
      return;
    }

    // O bot só promove se ele mesmo for ADM do grupo.
    const idsBot = [];
    const botJid = normalizarJid(sock && sock.user && sock.user.id);
    if (botJid) idsBot.push(botJid);
    const numBot = String(config.botNumber || '').replace(/[^0-9]/g, '');
    if (numBot) idsBot.push(numBot + '@s.whatsapp.net');
    const bot = acharParticipante(participantes, idsBot);
    if (!bot || !bot.admin) {
      await responder(sock, jid, msg, caixa('SER ADM', [
        '⚠️ Ainda não consigo te promover, ' + nome + ':',
        'eu não sou ADM desse grupo!',
        '',
        'Me coloca de ADM aí e digita *$seradm* de novo. 🛡️',
      ]));
      return;
    }

    try {
      await sock.groupParticipantsUpdate(jid, [dono.id], 'promote');
      grupo.limparCache();
      await responder(sock, jid, msg, caixa('SER ADM', [
        '👑 Pronto, ' + nome + ': você virou ADM do grupo! 🎉',
        'Agora manda no pedaço, irmão. 🛡️🔥',
      ]));
    } catch (e) {
      await responder(sock, jid, msg, caixa('SER ADM', [
        '😅 Tentei te promover, mas o WhatsApp não deixou.',
        'Confere se eu sou ADM do grupo e tenta de novo!',
      ]));
    }
  },
};
