// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const grupo = require('../utils/grupo');
const SEP = '━━━━━━━━━━━━━━━';
async function soAdm(sock, msg) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) { await responder(sock, jid, msg, '👥 *SÓ EM GRUPO*\n' + SEP + '\nEsse comando funciona dentro de um grupo, tá?'); return false; }
  if (!await require('../utils/grupo').podeAdmin(sock, msg)) { await responder(sock, jid, msg, '🔒 *SÓ ADM*\n' + SEP + '\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️'); return false; }
  return true;
}
module.exports = { name: 'totaladm', aliases: [], description: 'Estatísticas de ADMs do grupo (só ADM)',
 async run(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const jid = msg.key.remoteJid;
  const meta = await sock.groupMetadata(jid).catch(() => null);
  const participantes = (meta && meta.participants) || [];
  const adms = participantes.filter(p => p.admin);
  const superAdms = participantes.filter(p => p.admin === 'superadmin');
  const total = participantes.length;
  const pct = total ? Math.round(adms.length / total * 100) : 0;
  const porAdm = adms.length ? Math.round(total / adms.length) : total;
  const botAdm = await grupo.botEhAdmin(sock, jid).catch(() => false);
  await responder(sock, jid, msg, '🛡️ *EQUIPE DO GRUPO*\n' + SEP + '\n👑 Dono(s) do grupo: *' + superAdms.length + '*\n🛡️ ADMs no total: *' + adms.length + '* (' + pct + '% do grupo)\n👥 Membros: *' + total + '*\n⚖️ Cada ADM cuida de ~' + porAdm + ' membro(s)\n🤖 Bot é ADM: ' + (botAdm ? '*sim* ✅ (consegue apagar/banir)' : '*não* ⚠️ (promove o bot pra moderação completa)') + '\n' + SEP + '\n📋 Lista de nomes: *$listadm*');
 } };
