// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $sha256 <texto>: hash sha256 do texto.
const { responder } = require('../utils/header');
const crypto = require('crypto');
module.exports = { name: 'sha256', aliases: ['hash','hashsha256'], description: 'Hash sha256 de um texto: $sha256 <texto>',
 async run(sock, msg, args) {
  const txt = args.join(' ');
  if (!txt) { await responder(sock, msg.key.remoteJid, msg, '🔐 Use: $sha256 <texto>\nEx: $sha256 m4bot'); return; }
  const h = crypto.createHash('sha256').update(txt, 'utf8').digest('hex');
  await responder(sock, msg.key.remoteJid, msg, '🔐 *HASH SHA256*\n━━━━━━━━━━━━━━━\n📝 Texto: ' + txt.slice(0, 100) + '\n#️⃣ Hash:\n*' + h + '*');
 } };
