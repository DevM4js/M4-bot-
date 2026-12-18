// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar } = require('../utils/ia');
const SEP = '━━━━━━━━━━━━━━━';
module.exports = { name: 'iaquiz', aliases: [], description: 'A IA monta um quiz com gabarito escondido',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const tema = args.join(' ').trim() || 'conhecimentos gerais do Brasil';
  await responder(sock, jid, msg, '🧠 *IA QUIZ DA IA*\n' + SEP + '\n🤖 Pensando sobre *' + tema + '*...');
  const txt = await perguntar('Monte um quiz de 5 perguntas de múltipla escolha (A, B, C, D) em português do Brasil sobre "{tema}", dificuldade média. No final, coloque o gabarito separado com aviso de spoiler. Seja preciso nas respostas.'.replace('{tema}', tema));
  if (!txt) { await responder(sock, jid, msg, '😅 A IA não respondeu agora. Ela é gratuita e tem limite diário — tenta de novo mais tarde!'); return; }
  await responder(sock, jid, msg, '🧠 *IA QUIZ DA IA*\n' + SEP + '\n' + txt + '');
 } };
