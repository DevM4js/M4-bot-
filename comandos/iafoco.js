// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar } = require('../utils/ia');
const SEP = '━━━━━━━━━━━━━━━';
module.exports = { name: 'iafoco', aliases: [], description: 'Plano prático pra focar e sair da procrastinação',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const tema = args.join(' ').trim() || 'estudar sem pegar o celular';
  await responder(sock, jid, msg, '🎯 *IA FOCO*\n' + SEP + '\n🤖 Pensando sobre *' + tema + '*...');
  const txt = await perguntar('Você é um coach de foco direto e acolhedor. Monte um plano prático em português do Brasil pra pessoa focar em "{tema}", com passos numerados pra hoje, técnica de 25 minutos e como lidar com distrações, no máximo 200 palavras.'.replace('{tema}', tema));
  if (!txt) { await responder(sock, jid, msg, '😅 A IA não respondeu agora. Ela é gratuita e tem limite diário — tenta de novo mais tarde!'); return; }
  await responder(sock, jid, msg, '🎯 *IA FOCO*\n' + SEP + '\n' + txt + '');
 } };
