// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar } = require('../utils/ia');
const SEP = '━━━━━━━━━━━━━━━';
module.exports = { name: 'iamito', aliases: [], description: 'A IA conta um mito ou lenda sobre o tema',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const tema = args.join(' ').trim() || 'a origem do trovão';
  await responder(sock, jid, msg, '⚡ *IA MITO*\n' + SEP + '\n🤖 Pensando sobre *' + tema + '*...');
  const txt = await perguntar('Conte um mito ou lenda fascinante em português do Brasil sobre "{tema}" (pode ser de qualquer cultura, diga qual), em no máximo 220 palavras, tom de contador de histórias. Só a história.'.replace('{tema}', tema));
  if (!txt) { await responder(sock, jid, msg, '😅 A IA não respondeu agora. Ela é gratuita e tem limite diário — tenta de novo mais tarde!'); return; }
  await responder(sock, jid, msg, '⚡ *IA MITO*\n' + SEP + '\n' + txt + '');
 } };
