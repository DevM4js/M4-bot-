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
module.exports = { name: 'aniversariogp', aliases: [], description: 'Aniversário do grupo e contagem pra festa (só ADM)',
 async run(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const jid = msg.key.remoteJid;
  const meta = await sock.groupMetadata(jid).catch(() => null);
  if (!meta || !meta.creation) { await responder(sock, jid, msg, '🎂 O WhatsApp não informou a data de criação desse grupo 😅'); return; }
  const criado = new Date(meta.creation * 1000);
  const agora = new Date();
  const dias = Math.floor((agora - criado) / 86400000);
  const anos = Math.floor(dias / 365);
  let proximo = new Date(agora.getFullYear(), criado.getMonth(), criado.getDate());
  if (proximo < new Date(agora.getFullYear(), agora.getMonth(), agora.getDate())) proximo = new Date(agora.getFullYear() + 1, criado.getMonth(), criado.getDate());
  const faltam = Math.round((proximo - new Date(agora.getFullYear(), agora.getMonth(), agora.getDate())) / 86400000);
  const nome = meta.subject || 'Grupo';
  if (faltam === 0) {
    await responder(sock, jid, msg, '🎂🎉 *HOJE É ANIVERSÁRIO DO GRUPO!* 🎉🎂\n' + SEP + '\n*' + nome + '* completa *' + Math.max(1, anos) + ' ano(s)* hoje!\n👥 ' + ((meta.participants || []).length) + ' membros fazendo parte dessa história.\n\n🥳 Bora comemorar: *$sorteio* pra galera e bolo pra todo mundo! 🍰');
    return;
  }
  await responder(sock, jid, msg, '🎂 *ANIVERSÁRIO DO GRUPO*\n' + SEP + '\n👥 *' + nome + '*\n📅 Criado em: *' + criado.toLocaleDateString('pt-BR') + '* (' + dias + ' dia(s) de história)\n🎉 Próximo aniversário: *' + proximo.toLocaleDateString('pt-BR') + '*\n⏳ Faltam *' + faltam + ' dia(s)* pra festa!\n👥 Membros hoje: *' + ((meta.participants || []).length) + '*');
 } };
