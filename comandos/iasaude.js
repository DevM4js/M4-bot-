// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar } = require('../utils/ia');
const SEP = '━━━━━━━━━━━━━━━';
module.exports = { name: 'iasaude', aliases: [], description: 'Dicas gerais de bem-estar (não substitui médico)',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const tema = args.join(' ').trim() || 'dormir melhor';
  await responder(sock, jid, msg, '🩺 *IA SAÚDE*\n' + SEP + '\n🤖 Pensando sobre *' + tema + '*...');
  const txt = await perguntar('Dê dicas gerais de bem-estar e hábitos saudáveis em português do Brasil sobre "{tema}", em tópicos curtos e práticos. NÃO diagnostique, NÃO receite remédio e NÃO indique tratamento. Foque só em hábitos gerais (sono, água, movimento, alimentação equilibrada).'.replace('{tema}', tema));
  if (!txt) { await responder(sock, jid, msg, '😅 A IA não respondeu agora. Ela é gratuita e tem limite diário — tenta de novo mais tarde!'); return; }
  await responder(sock, jid, msg, '🩺 *IA SAÚDE*\n' + SEP + '\n' + txt + '\n\n⚠️ Dicas gerais de bem-estar — não substituem médico. Se tiver sintomas, procura um profissional de saúde.');
 } };
