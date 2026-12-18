// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis = require('../utils/apis');
const SEP = '━━━━━━━━━━━━━━━';
async function soAdm(sock, msg) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) { await responder(sock, jid, msg, '👥 *SÓ EM GRUPO*\n' + SEP + '\nEsse comando funciona dentro de um grupo, tá?'); return false; }
  if (!await require('../utils/grupo').podeAdmin(sock, msg)) { await responder(sock, jid, msg, '🔒 *SÓ ADM*\n' + SEP + '\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️'); return false; }
  return true;
}
module.exports = { name: 'qrgp', aliases: [], description: 'QR Code do link do grupo pra compartilhar (só ADM)',
 async run(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const jid = msg.key.remoteJid;
  try {
    const meta = await sock.groupMetadata(jid).catch(() => null);
    const code = await sock.groupInviteCode(jid);
    const link = 'https://chat.whatsapp.com/' + code;
    const url = apis.get('qrcode') + '/v1/create-qr-code/?size=512x512&margin=16&data=' + encodeURIComponent(link);
    const nome = (meta && meta.subject) || 'Nosso grupo';
    await sock.sendMessage(jid, { image: { url }, caption: '📷 *QR CODE DO GRUPO*\n' + SEP + '\n👥 *' + nome + '*\nAponta a câmera e entra direto!\n🔗 ' + link }, { quoted: msg });
  } catch (e) {
    await responder(sock, jid, msg, '😅 Não consegui gerar o QR do grupo agora. Confere se o bot é ADM e tenta de novo!');
  }
 } };
