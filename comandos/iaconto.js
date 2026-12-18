// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar } = require('../utils/ia');
const SEP = '━━━━━━━━━━━━━━━';
module.exports = { name: 'iaconto', aliases: [], description: 'A IA escreve um conto curtinho sobre o tema',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const tema = args.join(' ').trim() || 'um farol que guardava um segredo';
  await responder(sock, jid, msg, '📖 *IA CONTO*\n' + SEP + '\n🤖 Pensando sobre *' + tema + '*...');
  const txt = await perguntar('Escreva um conto curto e envolvente em português do Brasil sobre "{tema}", com começo, virada e final surpreendente, no máximo 250 palavras, com um título criativo na primeira linha. Só o conto.'.replace('{tema}', tema));
  if (!txt) { await responder(sock, jid, msg, '😅 A IA não respondeu agora. Ela é gratuita e tem limite diário — tenta de novo mais tarde!'); return; }
  await responder(sock, jid, msg, '📖 *IA CONTO*\n' + SEP + '\n' + txt + '');
 } };
