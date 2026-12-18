// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar } = require('../utils/ia');
const SEP = '━━━━━━━━━━━━━━━';
module.exports = { name: 'iafutebol', aliases: [], description: 'Análise de futebol da IA sobre o tema',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const tema = args.join(' ').trim() || 'o futuro da seleção brasileira';
  await responder(sock, jid, msg, '⚽ *IA FUTEBOL*\n' + SEP + '\n🤖 Pensando sobre *' + tema + '*...');
  const txt = await perguntar('Você é um comentarista esportivo brasileiro. Faça uma análise em português do Brasil sobre "{tema}", com contexto, pontos fortes/fracos e uma opinião embasada, no máximo 220 palavras. Se for sobre jogo futuro, deixe claro que é análise, não garantia de resultado.'.replace('{tema}', tema));
  if (!txt) { await responder(sock, jid, msg, '😅 A IA não respondeu agora. Ela é gratuita e tem limite diário — tenta de novo mais tarde!'); return; }
  await responder(sock, jid, msg, '⚽ *IA FUTEBOL*\n' + SEP + '\n' + txt + '');
 } };
