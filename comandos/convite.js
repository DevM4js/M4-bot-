// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const SEP = '━━━━━━━━━━━━━━━';
async function soAdm(sock, msg) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) { await responder(sock, jid, msg, '👥 *SÓ EM GRUPO*\n' + SEP + '\nEsse comando funciona dentro de um grupo, tá?'); return false; }
  if (!await require('../utils/grupo').podeAdmin(sock, msg)) { await responder(sock, jid, msg, '🔒 *SÓ ADM*\n' + SEP + '\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️'); return false; }
  return true;
}
module.exports = { name: 'convite', aliases: [], description: 'Cartão de convite bonito do grupo (só ADM)',
 async run(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const jid = msg.key.remoteJid;
  try {
    const meta = await sock.groupMetadata(jid).catch(() => null);
    const code = await sock.groupInviteCode(jid);
    const nome = (meta && meta.subject) || 'Nosso grupo';
    const membros = meta && meta.participants ? meta.participants.length : '?';
    const desc = meta && meta.desc ? '\n📝 ' + String(meta.desc).slice(0, 200) + '\n' : '\n';
    await responder(sock, jid, msg, '💌 *VOCÊ FOI CONVIDADO(A)!*\n' + SEP + '\n👥 Grupo: *' + nome + '*\n🧑‍🤝‍🧑 Membros: *' + membros + '*' + desc + '🔗 Entrar: https://chat.whatsapp.com/' + code + '\n' + SEP + '\n📌 Ao entrar, lê as regras com *$regras* e se apresenta pra galera! 😄');
  } catch (e) {
    await responder(sock, jid, msg, '😅 Não consegui gerar o convite agora. Confere se o bot é ADM do grupo e tenta de novo!');
  }
 } };
