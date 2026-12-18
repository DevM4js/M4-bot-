// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar } = require('../utils/ia');
const SEP = '━━━━━━━━━━━━━━━';
module.exports = { name: 'iafabula', aliases: [], description: 'Fábula com animais e moral da história',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const tema = args.join(' ').trim() || 'a tartaruga e o drone';
  await responder(sock, jid, msg, '🦊 *IA FÁBULA*\n' + SEP + '\n🤖 Pensando sobre *' + tema + '*...');
  const txt = await perguntar('Escreva uma fábula original em português do Brasil sobre "{tema}", com animais falantes, no máximo 180 palavras, terminando com a linha "Moral da história: ..." bem clara. Só a fábula.'.replace('{tema}', tema));
  if (!txt) { await responder(sock, jid, msg, '😅 A IA não respondeu agora. Ela é gratuita e tem limite diário — tenta de novo mais tarde!'); return; }
  await responder(sock, jid, msg, '🦊 *IA FÁBULA*\n' + SEP + '\n' + txt + '');
 } };
