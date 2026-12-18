// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar } = require('../utils/ia');
const SEP = '━━━━━━━━━━━━━━━';
module.exports = { name: 'iacordel', aliases: [], description: 'Cria um cordel nordestino rimado sobre o tema (ou manda só o tema)',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const tema = args.join(' ').trim() || 'a vida no sertão';
  await responder(sock, jid, msg, '📜 *IA CORDEL*\n' + SEP + '\n🤖 Pensando sobre *' + tema + '*...');
  const txt = await perguntar('Você é um cordelista nordestino talentoso. Escreva um cordel em português do Brasil sobre "{tema}", com estrofes de 6 versos rimados (ABCBDB), linguagem popular e divertida, no máximo 4 estrofes. Só o cordel, sem explicação.'.replace('{tema}', tema));
  if (!txt) { await responder(sock, jid, msg, '😅 A IA não respondeu agora. Ela é gratuita e tem limite diário — tenta de novo mais tarde!'); return; }
  await responder(sock, jid, msg, '📜 *IA CORDEL*\n' + SEP + '\n' + txt + '');
 } };
