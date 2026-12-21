// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $tiraradv @pessoa — limpa a ficha de advertências (só ADM/dono).
const { responder } = require('../utils/header');
const grupo = require('../utils/grupo');
const advs = require('../utils/advertencias');
const { jidMarcado, resolverJidPessoa } = require('../utils/mencao');
const { mesmoUsuario, expandirIds } = require('../utils/identidade');
const config = require('../config');

module.exports = {
  name: 'rmadv',
  aliases: ['tiraradv', 'removeradv'],
  description: 'Tira as advertências de um membro: $tiraradv @pessoa (só ADM)',
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const p = config.prefix || '$';
    if (!jid.endsWith('@g.us')) {
      await responder(sock, jid, msg, '👥 Isso é só dentro de um grupo, irmão!');
      return;
    }
    if (!await grupo.podeAdmin(sock, msg)) {
      await responder(sock, jid, msg, '🔒 Só ADM do grupo (ou o dono) pode tirar advertência 🛡️');
      return;
    }
    const marcado = jidMarcado(msg);
    if (!marcado) {
      await responder(sock, jid, msg, '🧹 Use: *' + p + 'tiraradv @pessoa*');
      return;
    }
    const alvoJid = await resolverJidPessoa(sock, msg, marcado);
    const meta = await grupo.metadata(sock, jid).catch(() => null);
    const participantes = (meta && meta.participants) || [];
    const alvoPart = participantes.find((pt) =>
      mesmoUsuario(expandirIds([marcado, alvoJid]), advs.idsDeParticipante(pt)));
    const idsAlvo = [...new Set([marcado, alvoJid,
      ...advs.idsDeParticipante(alvoPart)].filter(Boolean))];
    const ex = advs.exibicao(jid, idsAlvo, participantes);
    const all = advs.load();
    const f = advs.ficha(all, jid, idsAlvo);
    const quantas = f.lista.length;
    const texto = quantas
      ? '🧹 *ADVERTÊNCIAS LIMPAS!*\n' + ex.texto + ' teve *' + quantas +
        ' advertência(s)* apagada(s). Ficha limpa! ✨'
      : '✅ ' + ex.texto + ' não tem advertência nenhuma aqui.';
    if (quantas) {
      f.lista = [];
      advs.gravarFicha(all, f);
      advs.save(all);
      try {
        const nome = ex.texto.startsWith('@') ? 'Um membro' : ex.texto;
        require('../utils/x9').registrar(jid,
          '🧹 As advertências de ' + nome + ' foram limpas por um ADM');
      } catch (e) { /* x9 nunca derruba o comando */ }
    }
    if (ex.mentions.length) {
      await sock.sendMessage(jid, { text: texto, mentions: ex.mentions }, { quoted: msg });
    } else {
      await responder(sock, jid, msg, texto);
    }
  },
};
