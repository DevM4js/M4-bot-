// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $totaladv — ranking de advertências do grupo (só ADM/dono).
const { responder } = require('../utils/header');
const grupo = require('../utils/grupo');
const advs = require('../utils/advertencias');

module.exports = {
  name: 'totaladv',
  aliases: ['rankingadv'],
  description: 'Ranking de advertências do grupo (só ADM)',
  async run(sock, msg) {
    const jid = msg.key.remoteJid;
    if (!jid.endsWith('@g.us')) {
      await responder(sock, jid, msg, '👥 Isso é só dentro de um grupo, irmão!');
      return;
    }
    if (!await grupo.podeAdmin(sock, msg)) {
      await responder(sock, jid, msg, '🔒 Só ADM do grupo (ou o dono) pode ver o ranking de advertências 🛡️');
      return;
    }
    const meta = await grupo.metadata(sock, jid).catch(() => null);
    const participantes = (meta && meta.participants) || [];
    const lista = advs.listarGrupo(jid).slice(0, 15);
    if (!lista.length) {
      await responder(sock, jid, msg,
        '✅ *SEM ADVERTÊNCIAS*\nNinguém tem advertência nesse grupo. Grupo comportado! 🎉');
      return;
    }
    const mentions = [];
    const linhas = lista.map((item, i) => {
      const ex = advs.exibicao(jid, item.ids, participantes);
      mentions.push(...ex.mentions);
      return (i + 1) + '. ' + ex.texto + ' — *' + item.lista.length + '/' + advs.LIMITE + ' adv*';
    });
    const total = lista.reduce((t, item) => t + item.lista.length, 0);
    const texto = '⚠️ *RANKING DE ADVERTÊNCIAS*\n\n' + linhas.join('\n') +
      '\n\nTotal no grupo: *' + total + ' advertência(s)*\n📌 ' +
      advs.LIMITE + ' advertências = banido instantaneamente 🚪';
    if (mentions.length) {
      await sock.sendMessage(jid, { text: texto, mentions }, { quoted: msg });
    } else {
      await responder(sock, jid, msg, texto);
    }
  },
};
