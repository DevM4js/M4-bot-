// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { perguntar } = require('../utils/ia');
const SEP = '━━━━━━━━━━━━━━━';
module.exports = { name: 'iaxadrez', aliases: [], description: 'Dica de xadrez da IA pro seu nível',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const tema = args.join(' ').trim() || 'como não cair em xeque-mate do pastor';
  await responder(sock, jid, msg, '♟️ *IA XADREZ*\n' + SEP + '\n🤖 Pensando sobre *' + tema + '*...');
  const txt = await perguntar('Você é um professor de xadrez paciente. Dê uma dica prática e valiosa em português do Brasil sobre "{tema}" para um jogador iniciante/intermediário, com um exemplo de posição ou jogada explicado em palavras simples, no máximo 180 palavras.'.replace('{tema}', tema));
  if (!txt) { await responder(sock, jid, msg, '😅 A IA não respondeu agora. Ela é gratuita e tem limite diário — tenta de novo mais tarde!'); return; }
  await responder(sock, jid, msg, '♟️ *IA XADREZ*\n' + SEP + '\n' + txt + '');
 } };
