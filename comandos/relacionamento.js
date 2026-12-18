// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $relacionamento [@pessoa]: mostra como tá o relacionamento —
// parceiro(a), status (solteiro/namorando/casado), quantos dias
// juntos e desde quando.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const prem = require('../utils/premium');
const namoro = require('../utils/namoro');
const { jidMarcado, resolverJidPessoa } = require('../utils/mencao');
const { idDoRemetente, digitosDe } = require('../utils/identidade');

module.exports = { name: 'relacionamento', aliases: ['relacao'], description: 'Mostra o relacionamento: $relacionamento ou $relacionamento @pessoa',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const marcado = jidMarcado(msg);
  let id, u, mencao;
  if (marcado) {
    const ids = await prem.idsDaPessoa(sock, jid, marcado);
    ({ id, u } = r.contaDeIds(ids));
    mencao = await resolverJidPessoa(sock, msg, marcado);
  } else {
    ({ id, u } = r.resolverConta(msg, sock));
    mencao = await resolverJidPessoa(sock, msg, idDoRemetente(msg, sock) || id);
  }
  if (!u) {
    await responder(sock, jid, msg, marcado
      ? '😅 Essa pessoa ainda não tem conta. Ela precisa criar com $criarconta.'
      : vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄']));
    return;
  }
  const st = namoro.statusDe(u);
  const quem = '@' + digitosDe(mencao) + ' (' + (u.nome || 'Alguém') + ')';
  const mentions = [mencao];
  let texto = '💞 *RELACIONAMENTO*\n━━━━━━━━━━━━━━━\n👤 ' + quem + '\n';
  if (st.estado === 'solteiro') {
    texto += '💔 Status: *Solteiro(a)*\n\n'
      + 'Quer mudar isso? Pede alguém com $namorar @pessoa 💘';
  } else {
    const parceiro = r.get(st.parceiroId);
    const parceiroMencao = await resolverJidPessoa(sock, msg, st.parceiroId);
    mentions.push(parceiroMencao);
    const comQuem = '@' + digitosDe(parceiroMencao) + ' (' + ((parceiro && parceiro.nome) || 'Alguém') + ')';
    if (st.estado === 'casado') {
      texto += '💍 Status: *Casado(a)*\n'
        + '❤️ Com: ' + comQuem + '\n';
      if (st.desde) texto += '📅 Casados desde: ' + namoro.dataBonita(st.desde) + ' (' + namoro.textoDias(st.desde) + ')\n';
      if (st.juntosDesde && st.juntosDesde !== st.desde) texto += '⏳ Juntos há: ' + namoro.textoDias(st.juntosDesde) + ' (desde ' + namoro.dataBonita(st.juntosDesde) + ')\n';
      texto += '\nQue dure pra sempre! 🥂💖';
    } else {
      texto += '💘 Status: *Namorando*\n'
        + '❤️ Com: ' + comQuem + '\n';
      if (st.desde) {
        texto += '📅 Desde: ' + namoro.dataBonita(st.desde) + '\n'
          + '⏳ Juntos há: ' + namoro.textoDias(st.desde) + '\n';
        const faltam = namoro.horasParaCasar(u);
        texto += faltam > 0
          ? '\n💍 Casamento libera em ' + faltam + (faltam === 1 ? ' hora' : ' horas') + ' (1 dia de namoro)'
          : '\n💍 Já pode pedir em casamento com $casar @pessoa!';
      } else {
        texto += '\n💍 Já pode pedir em casamento com $casar @pessoa!';
      }
    }
  }
  await sock.sendMessage(jid, { text: texto, mentions }, { quoted: msg });
 } };
