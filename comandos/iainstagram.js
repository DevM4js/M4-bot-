// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar } = require('../utils/ia');
const SEP = '━━━━━━━━━━━━━━━';
module.exports = { name: 'iainstagram', aliases: [], description: 'Ideia de post pro Instagram com legenda e hashtags',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const tema = args.join(' ').trim() || 'minha loja de bolos caseiros';
  await responder(sock, jid, msg, '📸 *IA INSTAGRAM*\n' + SEP + '\n🤖 Pensando sobre *' + tema + '*...');
  const txt = await perguntar('Você é um social media criativo. Crie uma ideia completa de post de Instagram em português do Brasil sobre "{tema}": formato (foto/reels/carrossel), roteiro ou descrição da imagem, legenda pronta pra copiar e 8 hashtags. Direto e utilizável.'.replace('{tema}', tema));
  if (!txt) { await responder(sock, jid, msg, '😅 A IA não respondeu agora. Ela é gratuita e tem limite diário — tenta de novo mais tarde!'); return; }
  await responder(sock, jid, msg, '📸 *IA INSTAGRAM*\n' + SEP + '\n' + txt + '');
 } };
