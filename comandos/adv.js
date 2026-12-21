// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $adv @pessoa [motivo] — advertência (só ADM/dono).
// 3 advertências = banido instantaneamente (removido do grupo).
// $adv lista — quem tem advertência no grupo.
// $adv ver @pessoa — ficha da pessoa.
// ADM, dono e o próprio bot nunca tomam advertência.
const { responder } = require('../utils/header');
const grupo = require('../utils/grupo');
const advs = require('../utils/advertencias');
const { jidMarcado, resolverJidPessoa } = require('../utils/mencao');
const { mesmoUsuario, expandirIds, idDoRemetente } = require('../utils/identidade');
const config = require('../config');

function caixa(titulo, linhas) {
  return '╭━━━『 ' + titulo + ' 』━━━╮\n\n' +
    linhas.join('\n') +
    '\n\n╰━━━『 ☠️ M4 BOT • Vinícius (M4) 』━━━╯';
}
function semAcento(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}
async function enviar(sock, jid, msg, texto, mentions) {
  if (mentions && mentions.length) {
    await sock.sendMessage(jid, { text: texto, mentions }, { quoted: msg });
  } else {
    await responder(sock, jid, msg, texto);
  }
}

module.exports = {
  name: 'adv',
  aliases: ['advertir', 'advertencia'],
  description: 'Advertência: $adv @pessoa [motivo] — 3 = banido (só ADM)',
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const p = config.prefix || '$';
    if (!jid.endsWith('@g.us')) {
      await responder(sock, jid, msg, '👥 Advertência é só dentro de um grupo, irmão!');
      return;
    }
    if (!await grupo.podeAdmin(sock, msg)) {
      await responder(sock, jid, msg, '🔒 Só ADM do grupo (ou o dono) pode dar advertência 🛡️');
      return;
    }
    const meta = await grupo.metadata(sock, jid).catch(() => null);
    const participantes = (meta && meta.participants) || [];
    const sub = semAcento((args || [])[0]);

    // ── $adv lista ──
    if (sub === 'lista' || sub === 'listar') {
      const lista = advs.listarGrupo(jid);
      if (!lista.length) {
        await responder(sock, jid, msg, caixa('⚠️ ADVERTÊNCIAS', [
          '✅ Ninguém tem advertência nesse grupo.',
          'Grupo comportado! 🎉',
        ]));
        return;
      }
      const mentions = [];
      const linhas = lista.slice(0, 20).map((item, i) => {
        const ex = advs.exibicao(jid, item.ids, participantes);
        mentions.push(...ex.mentions);
        const ultimo = item.lista[item.lista.length - 1] || {};
        return (i + 1) + '. ' + ex.texto + ' — *' + item.lista.length + '/' + advs.LIMITE + ' adv*' +
          (ultimo.motivo ? '\n┃ Último motivo: ' + ultimo.motivo : '');
      });
      await enviar(sock, jid, msg, caixa('⚠️ ADVERTÊNCIAS DO GRUPO', [
        ...linhas,
        '',
        '📌 Com ' + advs.LIMITE + ' advertências a pessoa é banida na hora.',
        '📌 Tirar: *' + p + 'tiraradv @pessoa*',
      ]), mentions);
      return;
    }

    const marcado = jidMarcado(msg);
    if (!marcado) {
      await responder(sock, jid, msg, caixa('⚠️ ADVERTÊNCIA', [
        'Use assim, irmão:',
        '',
        '┃ *' + p + 'adv @pessoa motivo* — dá advertência',
        '┃ *' + p + 'adv lista* — quem tem advertência',
        '┃ *' + p + 'adv ver @pessoa* — ficha da pessoa',
        '┃ *' + p + 'tiraradv @pessoa* — limpa a ficha',
        '',
        '📌 ' + advs.LIMITE + ' advertências = banido instantaneamente 🚪',
      ]));
      return;
    }
    const alvoJid = await resolverJidPessoa(sock, msg, marcado);
    const alvoPart = participantes.find((pt) =>
      mesmoUsuario(expandirIds([marcado, alvoJid]), advs.idsDeParticipante(pt)));
    const idsAlvo = [...new Set([
      marcado, alvoJid, ...advs.idsDeParticipante(alvoPart),
    ].filter(Boolean))];
    const ex = advs.exibicao(jid, idsAlvo, participantes);

    // ── $adv ver @pessoa ──
    if (sub === 'ver' || sub === 'ficha') {
      const all = advs.load();
      const f = advs.ficha(all, jid, idsAlvo);
      if (!f.lista.length) {
        await enviar(sock, jid, msg, caixa('⚠️ FICHA LIMPA', [
          '✅ ' + ex.texto + ' não tem advertência nenhuma aqui.',
        ]), ex.mentions);
        return;
      }
      await enviar(sock, jid, msg, caixa('⚠️ FICHA DE ADVERTÊNCIAS', [
        ex.texto + ' — *' + f.lista.length + '/' + advs.LIMITE + ' adv*',
        '',
        ...f.lista.map((a, i) =>
          (i + 1) + '. ' + (a.motivo || 'Sem motivo') +
          (a.data ? ' (' + a.data + ')' : '')),
        '',
        '📌 Na ' + advs.LIMITE + 'ª advertência é banido na hora 🚪',
      ]), ex.mentions);
      return;
    }

    // ── Proteções: ADM, dono, bot ──
    const idsBot = [sock.user && sock.user.id, sock.user && sock.user.lid,
      config.botNumber ? config.botNumber.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : null]
      .filter(Boolean);
    if (mesmoUsuario(expandirIds(idsAlvo), idsBot)) {
      await responder(sock, jid, msg, '🤖 Opa, advertência no próprio bot não, irmão! 😅');
      return;
    }
    const msgAlvo = { key: { remoteJid: jid, participant: alvoJid, participantAlt: marcado } };
    if (grupo.ehDono(msgAlvo, sock)) {
      await enviar(sock, jid, msg, '👑 ' + ex.texto + ' é o dono do bot — advertência nele não cola! 😎', ex.mentions);
      return;
    }
    if (alvoPart && alvoPart.admin) {
      await enviar(sock, jid, msg, '🛡️ ' + ex.texto + ' é ADM do grupo — ADM não toma advertência.', ex.mentions);
      return;
    }

    // Motivo: tudo depois da menção (args[0] é o @pessoa digitado).
    const motivo = (args || []).slice(1).join(' ').trim().slice(0, 200) || 'Sem motivo';
    const all = advs.load();
    const f = advs.ficha(all, jid, idsAlvo);
    const jaEstavaNoLimite = f.lista.length >= advs.LIMITE;
    if (!jaEstavaNoLimite) {
      f.lista.push({
        motivo,
        data: new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
        por: idDoRemetente(msg, sock) || '',
      });
      advs.gravarFicha(all, f);
      advs.save(all);
    }
    const total = f.lista.length;
    const nomeLimpo = ex.texto.startsWith('@') ? 'Um membro' : ex.texto;
    try {
      require('../utils/x9').registrar(jid,
        '⚠️ ' + nomeLimpo + ' tomou advertência ' + Math.min(total, advs.LIMITE) +
        '/' + advs.LIMITE + ' (' + motivo + ')');
    } catch (e) { /* x9 nunca derruba o adv */ }

    if (total < advs.LIMITE) {
      await enviar(sock, jid, msg, caixa('⚠️ ADVERTÊNCIA ' + total + '/' + advs.LIMITE, [
        ex.texto + ' recebeu uma advertência!',
        '',
        '┃ 📝 Motivo: ' + motivo,
        '┃ ⚠️ Ficha: *' + total + '/' + advs.LIMITE + ' adv*',
        '',
        total === advs.LIMITE - 1
          ? '🚨 *Último aviso!* Na próxima é banido instantaneamente.'
          : '📌 Com ' + advs.LIMITE + ' advertências é banido instantaneamente.',
      ]), ex.mentions);
      return;
    }

    // ── Terceira: ban instantâneo ──
    const botAdm = await grupo.botEhAdmin(sock, jid).catch(() => false);
    if (!botAdm) {
      await enviar(sock, jid, msg, caixa('⚠️ ADVERTÊNCIA ' + advs.LIMITE + '/' + advs.LIMITE, [
        ex.texto + ' bateu ' + advs.LIMITE + ' advertências!',
        '',
        '┃ 📝 Motivo: ' + motivo,
        '',
        '🚪 Era pra ser banido agora, mas eu não sou ADM',
        'do grupo e não consigo remover. Me promove a ADM',
        'e manda *' + p + 'adv @pessoa* de novo que eu removo na hora!',
      ]), ex.mentions);
      return;
    }
    let baniu = false;
    try {
      const alvoRemover = (alvoPart && (alvoPart.id || alvoPart.lid)) || alvoJid;
      await sock.groupParticipantsUpdate(jid, [alvoRemover], 'remove');
      baniu = true;
    } catch (e) { baniu = false; }
    if (!baniu) {
      await enviar(sock, jid, msg, caixa('⚠️ ADVERTÊNCIA ' + advs.LIMITE + '/' + advs.LIMITE, [
        ex.texto + ' bateu ' + advs.LIMITE + ' advertências,',
        'mas o WhatsApp recusou a remoção agora 😅',
        '',
        '📌 A ficha ficou em ' + advs.LIMITE + '/' + advs.LIMITE + ' — tenta de novo',
        'com *' + p + 'adv @pessoa* daqui a pouco.',
      ]), ex.mentions);
      return;
    }
    // Banido: ficha limpa (se voltar um dia, começa do zero).
    const all2 = advs.load();
    const f2 = advs.ficha(all2, jid, idsAlvo);
    f2.lista = [];
    advs.gravarFicha(all2, f2);
    advs.save(all2);
    try {
      require('../utils/x9').registrar(jid,
        '🚪 ' + nomeLimpo + ' foi BANIDO do grupo (' + advs.LIMITE + ' advertências)');
    } catch (e) { /* x9 nunca derruba o adv */ }
    await enviar(sock, jid, msg, caixa('🚪 BANIDO — ' + advs.LIMITE + ' ADVERTÊNCIAS', [
      ex.texto + ' bateu ' + advs.LIMITE + ' advertências e foi',
      'removido do grupo instantaneamente! 🚪💥',
      '',
      '┃ 📝 Último motivo: ' + motivo,
      '',
      '📌 Respeita as regras que ninguém toma adv, galera! 🔥',
    ]), ex.mentions);
  },
};
