// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar } = require('../utils/ia');
const SEP = '━━━━━━━━━━━━━━━';
module.exports = { name: 'iadinheiro', aliases: [], description: 'Educação financeira simples e prática',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const tema = args.join(' ').trim() || 'como sair das dívidas do cartão';
  await responder(sock, jid, msg, '💰 *IA DINHEIRO*\n' + SEP + '\n🤖 Pensando sobre *' + tema + '*...');
  const txt = await perguntar('Você é um educador financeiro que fala simples. Explique em português do Brasil sobre "{tema}" com exemplos em reais do dia a dia, tópicos curtos e um primeiro passo prático. Não recomende investimento específico nem prometa ganho.'.replace('{tema}', tema));
  if (!txt) { await responder(sock, jid, msg, '😅 A IA não respondeu agora. Ela é gratuita e tem limite diário — tenta de novo mais tarde!'); return; }
  await responder(sock, jid, msg, '💰 *IA DINHEIRO*\n' + SEP + '\n' + txt + '\n\n⚠️ Conteúdo educativo, não é recomendação de investimento.');
 } };
