// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar } = require('../utils/ia');
const SEP = '━━━━━━━━━━━━━━━';
module.exports = { name: 'iahaiku', aliases: [], description: 'Cria haikus sobre o tema que você mandar',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const tema = args.join(' ').trim() || 'a chuva de verão';
  await responder(sock, jid, msg, '🌸 *IA HAIKU*\n' + SEP + '\n🤖 Pensando sobre *' + tema + '*...');
  const txt = await perguntar('Escreva 3 haikus em português do Brasil sobre "{tema}", cada um com 3 versos curtos (5-7-5 sílabas quando possível), imagens da natureza e sentimento. Separe os haikus com uma linha em branco e numere. Só os haikus.'.replace('{tema}', tema));
  if (!txt) { await responder(sock, jid, msg, '😅 A IA não respondeu agora. Ela é gratuita e tem limite diário — tenta de novo mais tarde!'); return; }
  await responder(sock, jid, msg, '🌸 *IA HAIKU*\n' + SEP + '\n' + txt + '');
 } };
