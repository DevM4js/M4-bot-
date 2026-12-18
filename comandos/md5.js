// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $md5 <texto>: hash md5 do texto.
const { responder } = require('../utils/header');
const crypto = require('crypto');
module.exports = { name: 'md5', aliases: ['hashmd5'], description: 'Hash md5 de um texto: $md5 <texto>',
 async run(sock, msg, args) {
  const txt = args.join(' ');
  if (!txt) { await responder(sock, msg.key.remoteJid, msg, '🔐 Use: $md5 <texto>\nEx: $md5 m4bot'); return; }
  const h = crypto.createHash('md5').update(txt, 'utf8').digest('hex');
  await responder(sock, msg.key.remoteJid, msg, '🔐 *HASH MD5*\n━━━━━━━━━━━━━━━\n📝 Texto: ' + txt.slice(0, 100) + '\n#️⃣ Hash:\n*' + h + '*');
 } };
